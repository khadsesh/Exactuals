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
    public class CodesMarketGroupListRepository : GenericSPRepository<CodesMarketGroupEntity, npc_sp_com_getmkt_grplist_Result>, ICodesMarketGroupListRepository
    {
        public CodesMarketGroupListRepository():base(AdminProcNames.CodesMarketGroupListRepository)
        {

        }

        protected override List<CodesMarketGroupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_grplist_Result> spResult)
        {
            List<CodesMarketGroupEntity> objCodesMarketGroupList = new List<CodesMarketGroupEntity>();

            objCodesMarketGroupList = (from a in spResult
                                    select new CodesMarketGroupEntity
                                    {
                                        R2mGroupCode = a.r2m_group_cd,
                                        R2mGroupDescription = a.r2m_group_desc
                                    }).ToList();
            return objCodesMarketGroupList;
        }
    }

    public class CodesMarketGroupRepository : GenericSPRepository<CodesMarketGroupEntity, npc_sp_com_getmkt_grplistall_Result>, ICodesMarketGroupRepository
    {
        public CodesMarketGroupRepository() : base(AdminProcNames.CodesMarketGroupRepository)
        {

        }

        protected override List<CodesMarketGroupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_grplistall_Result> spResult)
        {
            List<CodesMarketGroupEntity> objCodesMarketGroupList = new List<CodesMarketGroupEntity>();

            objCodesMarketGroupList = (from a in spResult
                                       select new CodesMarketGroupEntity
                                       {
                                           R2mCode = a.r2m_cd,
                                           R2mDescription = a.r2m_desc
                                       }).ToList();
            return objCodesMarketGroupList;
        }
    }

    public class CodesMarketGroupListDetailRepository : GenericSPRepository<CodesMarketGroupEntity, npc_sp_com_getmkt_grpdetail_Result>, ICodesMarketGroupListDetailRepository
    {
        public CodesMarketGroupListDetailRepository() : base(AdminProcNames.CodesMarketGroupListDetailRepository)
        {

        }

        protected override List<CodesMarketGroupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_grpdetail_Result> spResult)
        {
            List<CodesMarketGroupEntity> objCodesMarketGroupListDetail = new List<CodesMarketGroupEntity>();

            objCodesMarketGroupListDetail = (from a in spResult
                                       select new CodesMarketGroupEntity
                                       {
                                          R2mGroupCode = a.r2m_group_cd,
                                          R2mGroupDescription = a.r2m_group_desc,
                                          Createdby = a.created_by, 
                                          CreatedDate = Convert.ToString(a.created_dt), 
                                          RevisedBy = a.revised_by, 
                                          RevisedDate = Convert.ToString(a.revised_dt)
                                       }).ToList();
            return objCodesMarketGroupListDetail;
        }
    }

    public class CodesMarketGroupListDetailAUDRepository : GenericSPRepository<CodesMarketGroupEntity, npc_sp_com_updmkt_grpdetail_Result>, ICodesMarketGroupListDetailAUDRepository
    {
        public CodesMarketGroupListDetailAUDRepository() : base(AdminProcNames.CodesMarketGroupListDetailAUDRepository)
        {

        }
    }

    public class CodesMarketGroupAssignRepository : GenericSPRepository<CodesMarketGroupEntity, npc_sp_com_getmkt_grpassign_Result>, ICodesMarketGroupAssignRepository
    {
        public CodesMarketGroupAssignRepository() : base(AdminProcNames.CodesMarketGroupAssignRepository)
        {

        }

        protected override List<CodesMarketGroupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_grpassign_Result> spResult)
        {
            List<CodesMarketGroupEntity> objCodesMarketGroupListDetail = new List<CodesMarketGroupEntity>();

            objCodesMarketGroupListDetail = (from a in spResult
                                             select new CodesMarketGroupEntity
                                             {
                                                R2mCode = a.r2m_cd,
                                                R2mDescription = a.r2m_desc,
                                                Status = a.status
                                             }).ToList();
            return objCodesMarketGroupListDetail;
        }
    }

    public class CodesMarketGroupAssignAUDRepository : GenericSPRepository<CodesMarketGroupEntity, npc_sp_com_updmkt_grpassign_Result>, ICodesMarketGroupAssignAUDRepository
    {
        public CodesMarketGroupAssignAUDRepository() : base(AdminProcNames.CodesMarketGroupAssignAUDRepository)
        {

        }
    }


}