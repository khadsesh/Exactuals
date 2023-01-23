using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class CodesMarketListDetailRepository : GenericSPRepository<CodesMarketListEntity, npc_sp_com_getmkt_codedetail_Result>,ICodesMarketListDetailRepository 
    {
        public CodesMarketListDetailRepository():base(AdminProcNames.CodesMarketListDetailRepository)
        {

        }

        protected override List<CodesMarketListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_codedetail_Result> spResult)
        {
            List<CodesMarketListEntity> objCodesMarketList = new List<CodesMarketListEntity>();

            objCodesMarketList = (from a in spResult
                                    select new CodesMarketListEntity
                                    {
                                        Code = a.code,
                                        Description = a.description,
                                        MarketDefault = a.marketdefault,
                                        Createdby = a.created_by,
                                        CreatedDate = Convert.ToString(a.created_dt),
                                        RevisedBy = a.revised_by,
                                        RevisedDate = Convert.ToString(a.revised_dt)
                                    }).ToList();
            return objCodesMarketList;
        }
    }

    public class CodesMarketListDetailAUDRepository : GenericSPRepository<CodesMarketListEntity, npc_sp_com_updmkt_codedetail_Result>,ICodesMarketListDetailAUDRepository 
    {
        public CodesMarketListDetailAUDRepository():base(AdminProcNames.CodesMarketListDetailAUDRepository)
        {

        }
    }

    public class CodesMarketListRepository : GenericSPRepository<CodesMarketListEntity, npc_sp_com_getmkt_codelist_Result>, ICodesMarketListRepository
    {
        public CodesMarketListRepository() : base(AdminProcNames.CodesMarketListRepository)
        {

        }

        protected override List<CodesMarketListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_codelist_Result> spResult)
        {
            List<CodesMarketListEntity> objCodesMarketList = new List<CodesMarketListEntity>();

            objCodesMarketList = (from a in spResult
                                  select new CodesMarketListEntity
                                  {
                                      Code = a.code,
                                      Description = a.description,
                                      MarketDefault = a.marketdefault,
                                     
                                  }).ToList();
            return objCodesMarketList;
        }
    }

}