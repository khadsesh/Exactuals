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
    public class CodesSystemCodeTypeRepository : GenericSPRepository<CodesSystemCodeEntity, npc_sp_com_getmkt_codetypeall_Result>, ICodesSystemCodeTypeRepository
    {
        public CodesSystemCodeTypeRepository():base(AdminProcNames.CodesSystemCodeTypeRepository)
        {

        }
        protected override List<CodesSystemCodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_codetypeall_Result> spResult)
        {
            List<CodesSystemCodeEntity> objSystemCodesList = new List<CodesSystemCodeEntity>();

            objSystemCodesList = (from a in spResult
                                       select new CodesSystemCodeEntity
                                       {
                                          CodeTypeCode = a.code_type_cd
                                       }).ToList();
            return objSystemCodesList;
        }
    }

    public class CodesSystemCodeDetailRepository : GenericSPRepository<CodesSystemCodeEntity, npc_sp_com_getmkt_syscodedetail_Result>, ICodesSystemCodeDetailRepository
    {
        public CodesSystemCodeDetailRepository() : base(AdminProcNames.CodesSystemCodeDetailRepository)
        {

        }

        protected override List<CodesSystemCodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_syscodedetail_Result> spResult)
        {
            List<CodesSystemCodeEntity> objSystemCodesList = new List<CodesSystemCodeEntity>();

            objSystemCodesList = (from a in spResult
                                  select new CodesSystemCodeEntity
                                  {
                                     SystemCode = a.system_cd,
                                     CodeTypeCode = a.code_type_cd,
                                     CommonCode = a.common_cd,
                                     CodeLength = a.code_len,
                                     SystemCodeDescription = a.system_code_desc,
                                     EffectiveDate = a.eff_dt, 
                                     ExpireDate = a.exp_dt,
                                     Sort1 = a.sort1,
                                     Sort2 = a.sort2,
                                     ExpireComment = a.exp_comment,
                                     Createdby = a.created_by,
                                     CreatedDate = Convert.ToString(a.created_dt),
                                     RevisedBy = a.revised_by,
                                     RevisedDate = a.revised_dt
                                  }).ToList();
            return objSystemCodesList;
        }
    }

    public class CodesSystemCodeDetailAUDRepository : GenericSPRepository<CodesSystemCodeEntity, npc_sp_com_updmkt_sys_codedetail_Result>, ICodesSystemCodeDetailAUDRepository
    {
        public CodesSystemCodeDetailAUDRepository() : base(AdminProcNames.CodesSystemCodeDetailAUDRepository)
        {

        }
    }

    public class CodesSystemCodeRepository : GenericSPRepository<CodesSystemCodeEntity, npc_sp_com_getmkt_syscode_Result>, ICodesSystemCodeRepository
    {
        public CodesSystemCodeRepository() : base(AdminProcNames.CodesSystemCodeRepository)
        {

        }
        protected override List<CodesSystemCodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_syscode_Result> spResult)
        {
            List<CodesSystemCodeEntity> objSystemCodesList = new List<CodesSystemCodeEntity>();

            objSystemCodesList = (from a in spResult
                                  select new CodesSystemCodeEntity
                                  {
                                      SystemCode = a.system_cd,                                     
                                      CommonCode = a.common_cd,                                  
                                      SystemCodeDescription = a.system_code_desc,
                                      EffectiveDate = a.eff_dt,
                                      ExpireDate = a.exp_dt                                
                                  }).ToList();
            return objSystemCodesList;
        }
    }


}