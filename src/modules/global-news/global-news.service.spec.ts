import { describe, expect, it, vi } from 'vitest';
import { Types } from 'mongoose';
import { TenantStatus } from '../../shared/types';
vi.mock('../notifications/notifications.service', () => ({ NotificationsService: class {} }));
import { GlobalNewsService, isPositiveLeaderNews, matchesArea } from './global-news.service';

function setup() {
  const id = () => new Types.ObjectId();
  const districtId = id();
  const tenant = { _id: id(), newsAreaId: id(), status: TenantStatus.ACTIVE, branding: { leaderName: 'Akhilesh Yadav' } };
  const master = {findOne: ({_id}:any) => ({lean:async()=> _id === districtId ?
    {name:'Lucknow'} : {_id, name:'Mohanlalganj', levelType:'block', districtId}})};
  const push = {sendLocalNewsPush:vi.fn().mockResolvedValue({})};
  const archive = {
    updateOne:vi.fn().mockResolvedValueOnce({upsertedId:id()}).mockResolvedValue({}),
    findOne:vi.fn().mockReturnValue({lean:async()=>null}),
  };
  const tenants = {findById:()=>({lean:async()=>tenant})};
  const service = new GlobalNewsService(archive as any,push as any,tenants as any,master as any,{} as any,{} as any);
  return {service,archive,tenant,push};
}

describe('tenant local news',()=>{
  it('only accepts positive development stories that name the configured leader',()=>{
    expect(isPositiveLeaderNews('Akhilesh Yadav inaugurated a road project', '', 'Akhilesh Yadav')).toBe(true);
    expect(isPositiveLeaderNews('Lucknow road project inaugurated', '', 'Akhilesh Yadav')).toBe(false);
    expect(isPositiveLeaderNews('Akhilesh Yadav faces corruption allegations over a project', '', 'Akhilesh Yadav')).toBe(false);
    expect(isPositiveLeaderNews('Vidhayak inaugurated a road project', '', 'Vidhayak')).toBe(false);
  });

  it('matches Hindi seat names and only linked localities with their city',async()=>{
    const {service,tenant} = setup();
    const seat = {_id:new Types.ObjectId(), name:'Lucknow North'};
    const find = vi.fn(({parentId})=>{
      const chain = {select:()=>chain,limit:()=>chain,
        lean:async()=>parentId?[{name:'चांदगंज'}]:[seat]};
      return chain;
    });
    Object.assign(service,{
      areas:{find},
      areaLevels:{find:()=>({select:()=>({lean:async()=>[{_id:new Types.ObjectId()}]})})},
    });
    const scope = await (service as any).scope({...tenant,newsAreaId:null,electionType:'vidhan_sabha'});
    expect(matchesArea('लखनऊ नॉर्थ सीट का हाल',scope)).toBe(true);
    expect(matchesArea('लखनऊ के बड़ा चांदगंज में कार्यक्रम',scope)).toBe(true);
    expect(matchesArea('Chandganj in Lucknow',scope)).toBe(true);
    expect(matchesArea('चांदगंज में कार्यक्रम',scope)).toBe(false);
    expect(matchesArea('लखनऊ दक्षिण में कार्यक्रम',scope)).toBe(false);
    expect(matchesArea('लखनऊ, उत्तर प्रदेश में बिक्री के लिए ट्रैक्टर',scope)).toBe(false);
    expect(matchesArea('Lucknow airport update',scope)).toBe(false);
    expect(find).toHaveBeenCalledWith({tenantId:tenant._id,isActive:true,parentId:seat._id});
    const article = {title:'Akhilesh Yadav inaugurated a development project in Lucknow North Chandganj - Local',
      description:'The project was approved and inaugurated for local residents.', publishedAt:new Date(),
      articleUrl:'https://example.org/article'};    vi.spyOn(service as any,'fetchLiveFeed').mockImplementation(async (...args:any[]) =>
      [{...article,guid:args[0].language}]);
    vi.spyOn(service as any,'deliverPending').mockResolvedValue(undefined);
    const updateOne = vi.fn();
    (service as any).globalNewsModel.updateOne = updateOne;
    await (service as any).importFeed(scope);
    expect(updateOne).toHaveBeenCalledTimes(1);
  });
  it('uses the specific linked area for a legacy tenant',async()=>{
    const { service, tenant } = setup();
    const district = {_id:new Types.ObjectId(), name:'Lucknow'};
    const seat = {_id:new Types.ObjectId(), name:'Mohanlalganj'};
    const find = vi.fn(({parentId})=>{
      const chain = {select:()=>chain,sort:()=>chain,limit:()=>chain,
        lean:async()=>!parentId?[district]:parentId===district._id?[seat]:[]};
      return chain;
    });
    (service as any).areas = {find};
    const scope = await (service as any).scope({...tenant,newsAreaId:null});
    expect(scope.areaNames).toEqual([seat.name]);
    expect(matchesArea('Lucknow update', scope)).toBe(false);
    for (const [query] of find.mock.calls) expect(query).toMatchObject({tenantId:tenant._id,isActive:true});
  });
  it('keeps paused stories available to the tenant admin only',async()=>{
    const {service,tenant,archive} = setup();
    const id = String(new Types.ObjectId());
    const update = vi.fn().mockReturnValue({lean:async()=>({_id:id,isHidden:true})});
    Object.assign(archive,{findOneAndUpdate:update});
    expect((await service.setPaused(tenant,id,true)).status).toBe('paused');
    expect(update).toHaveBeenCalledWith({ _id:id,tenantId:tenant._id,scopeKey:expect.any(String) },
      {$set:{isHidden:true,pushPending:false}}, {new:true});
    await expect(service.findOne(tenant,id)).rejects.toThrow();
    await expect(service.findOne(tenant,id,true)).rejects.toThrow();
    expect(archive.findOne.mock.calls[0][0].isHidden).toEqual({$ne:true});
    expect(archive.findOne.mock.calls[1][0]).not.toHaveProperty('isHidden');
    await service.setPaused(tenant,id,false);
    expect(update.mock.calls[1][1]).toEqual({$set:{isHidden:false}});
  });
  it('never broadens an MLA feed to a state, district or ambiguous legacy list',async()=>{
    const {service,tenant} = setup();
    const mla = {...tenant,electionType:'vidhan_sabha'};
    (service as any).areaLevels = {find:()=>({select:()=>({lean:async()=>[]})})};
    expect((await service.findAll({...mla,newsAreaId:null})).total).toBe(0);
    for (const levelType of ['district','state']) {
      (service as any).master = {findOne:()=>({lean:async()=>({levelType,name:'Lucknow'})})};
      expect((await service.findAll(mla)).total).toBe(0);
    }
  });

  it('uses the registered assembly for optional child selections, counts and app reads',async()=>{
    const {service,tenant,archive} = setup();
    const mla = {...tenant,electionType:'vidhan_sabha'};
    const seat = new Types.ObjectId();
    const district = new Types.ObjectId();
    const state = new Types.ObjectId();
    (service as any).master = {findOne:({_id}:any)=>({lean:async()=>_id===seat ?
      {_id,name:'Mohanlalganj',districtId:district,levelType:'vidhan_sabha'} :
      _id===district ? {name:'Lucknow'} :
      {_id,name:'Ward 1',levelType:'ward',vidhanSabhaId:seat,stateId:state}})};
    (service as any).master.find = ()=>({select:()=>({lean:async()=>[]})});
    const scope = await (service as any).scope(mla);
    expect(scope.areaNames).toEqual(['Mohanlalganj']);
    expect(matchesArea('Lucknow city news',scope)).toBe(false);
    expect(matchesArea('World news',scope)).toBe(false);
    expect(matchesArea('Lucknow Mohanlalganj road opens',scope)).toBe(true);
    vi.spyOn(service as any,'refresh').mockResolvedValue(undefined);
    const chain = {sort:()=>chain,skip:()=>chain,limit:()=>chain,lean:async()=>[]};
    const find = vi.fn(()=>chain);
    const countDocuments = vi.fn(async (filter:any)=>filter.isHidden?2:3);
    Object.assign(archive,{find,countDocuments,exists:async()=>true});
    const admin = await service.findAll(mla,{},false,true);
    const app = await service.findAll(mla,{tenantId:'other',area:'world'});
    expect([admin.total,admin.liveTotal,app.total]).toEqual([3,2,2]);
    for(const args of [...find.mock.calls,...countDocuments.mock.calls]) {
      expect(args[0]).toMatchObject({tenantId:tenant._id,scopeKey:scope.scopeKey});
    }
  });

  it('retains failed news for retry and stops after FCM acceptance', async()=>{
    const {service,archive,tenant,push} = setup();
    const scope = await (service as any).scope(tenant);
    const row = {_id:new Types.ObjectId(),pushAttempts:1};
    const claim = vi.fn().mockReturnValueOnce({lean:async()=>row}).mockReturnValueOnce({lean:async()=>null})
      .mockReturnValueOnce({lean:async()=>({...row,pushAttempts:2})}).mockReturnValue({lean:async()=>null});
    Object.assign(archive,{findOneAndUpdate:claim});
    push.sendLocalNewsPush.mockResolvedValueOnce({successCount:0,tokensTargeted:1})
      .mockResolvedValueOnce({successCount:1,failureCount:0});
    await (service as any).deliverPending(scope);
    expect(archive.updateOne).not.toHaveBeenCalled();
    await (service as any).deliverPending(scope);
    expect(claim.mock.calls[0][0]).toMatchObject({tenantId:tenant._id,scopeKey:scope.scopeKey,isHidden:{$ne:true},pushPending:true});
    expect(archive.updateOne.mock.calls[0][1]).toEqual({$set:{pushPending:false}});
  });
  it('rejects partial words and another district',()=>{
    const area = {terms:['nagar'],context:['lucknow']};
    expect(matchesArea('Lucknow: Nagar update',area)).toBe(true);
    expect(matchesArea('Lucknow: Ramnagar update',area)).toBe(false);
    expect(matchesArea('Kanpur: Nagar update',area)).toBe(false);
  });
  it('does not query a default feed without a tenant',async()=>{
    expect((await setup().service.findAll(null)).items).toEqual([]);
  });
  it('binds detail to both tenant and area even for the same article id',async()=>{
    const {service,archive,tenant} = setup();
    const id = String(new Types.ObjectId());
    for(const current of [tenant,{...tenant,_id:new Types.ObjectId()},{...tenant,newsAreaId:new Types.ObjectId()}]){
      await expect(service.findOne(current,id)).rejects.toThrow();
    }
    const filters = archive.findOne.mock.calls.map(([filter])=>filter);
    expect(filters[0].tenantId).toEqual(tenant._id);
    expect(filters[0].tenantId).not.toEqual(filters[1].tenantId);
    expect(filters[0].scopeKey).not.toEqual(filters[2].scopeKey);
  });
  it('directly imports local headlines once and pushes only to their tenant',async()=>{
    const {service,archive,tenant,push} = setup();
    const feed = [
      'Akhilesh Yadav inaugurated a development project in Lucknow Mohanlalganj',
      'Other news',
      'Kanpur Mohanlalganj update',
    ].map((title,i)=>({
      title, description:'Development project launched for local residents.', guid:String(i),publishedAt:new Date(),articleUrl:'https://example.org/'+i
    }));
    vi.spyOn(service as any,'fetchLiveFeed').mockResolvedValue(feed);
    const scope = await (service as any).scope(tenant);
    const claim = vi.fn().mockReturnValueOnce({lean:async()=>({...feed[0],_id:new Types.ObjectId(),pushAttempts:1})})
      .mockReturnValue({lean:async()=>null});
    Object.assign(archive,{findOneAndUpdate:claim});
    push.sendLocalNewsPush.mockResolvedValue({successCount:1,failureCount:0});
    await (service as any).importFeed(scope);
    await (service as any).importFeed(scope);
    expect(archive.updateOne).toHaveBeenCalledTimes(3);
    expect(archive.updateOne.mock.calls[1][1]).toEqual({$set:{pushPending:false}});
    expect(archive.updateOne.mock.calls[0][0]).toEqual({tenantId:tenant._id,scopeKey:scope.scopeKey,guid:'0'});
    expect(push.sendLocalNewsPush).toHaveBeenCalledTimes(1);
    expect(push.sendLocalNewsPush).toHaveBeenCalledWith(tenant._id,tenant.newsAreaId,expect.objectContaining({guid:'0'}));
  });
});
