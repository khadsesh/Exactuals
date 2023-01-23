using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SchedulingCalcMasterGLCodeRepository : GenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintGLSrcUpd_Result>, ISchedulingCalcMasterGLCodeRepository
    {
        public SchedulingCalcMasterGLCodeRepository() : base(DataStagingProcNames.SchedulingCalcMasterGLCodeRepository)
        {
        }

        protected override List<SchedulingCalcMasterGLCodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_HVARMaintGLSrcUpd_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingCalcMasterGLCodeEntity
                    {
                        GLItemCode = a.gl_item_cd,
                        ReverseSign = a.No_column_name1,
                        HvArCalcRulesGLId = a.hv_ar_calc_rules_gl_id,
                        Source = a.source
                    }).ToList();
        }
    }

    public class SchedulingCalcMasterGLCodeAUDRepository : GenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintGLSrcUpd_Result>, ISchedulingCalcMasterGLCodeAUDRepository
    {
        public SchedulingCalcMasterGLCodeAUDRepository() : base(DataStagingProcNames.SchedulingCalcMasterGLCodeRepository)
        {
        }
    }

    public class SchedulingCalcMasterGLCodeDetailRepository : GenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintgetGLItem_Result>, ISchedulingCalcMasterGLCodeDetailRepository
    {
        public SchedulingCalcMasterGLCodeDetailRepository() : base(DataStagingProcNames.SchedulingCalcMasterGLCodeDetailRepository)
        {
        }

        protected override List<SchedulingCalcMasterGLCodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_HVARMaintgetGLItem_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingCalcMasterGLCodeEntity
                    {
                        ItemCode = a.Item_cd,
                        ItemDescription = a.Item_desc,
                        ReverseSign = a.RevSign,
                        HvArCalcRulesGLId = a.hv_ar_calc_rules_gl_id,
                        ReverseSignAdd = a.RevSign
                    }).ToList();
        }
    }

    public class SchedulingCalcMasterGLCodeItemCodeRepository : GenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintOPGLSave_Result>, ISchedulingCalcMasterGLCodeItemCodeRepository
    {
        public SchedulingCalcMasterGLCodeItemCodeRepository() : base(DataStagingProcNames.SchedulingCalcMasterGLCodeItemCodeRepository)
        {
        }

        protected override List<SchedulingCalcMasterGLCodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_HVARMaintOPGLSave_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingCalcMasterGLCodeEntity
                    {
                        GLItemCode = a.GL_Item,
                        Source = a.Source_cd
                    }).ToList();
        }
    }

    public class SchedulingCalcMasterGLCodeItemCodeAUDRepository : GenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintOPGLSave_Result>, ISchedulingCalcMasterGLCodeItemCodeAUDRepository
    {
        public SchedulingCalcMasterGLCodeItemCodeAUDRepository() : base(DataStagingProcNames.SchedulingCalcMasterGLCodeItemCodeRepository)
        {
        }
    }

    public class SchedulingCalcMasterGLCodeSearchGLCodeforAddRepository : GenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintgetGLItem_Result>, ISchedulingCalcMasterGLCodeSearchGLCodeforAddRepository
    {
        public SchedulingCalcMasterGLCodeSearchGLCodeforAddRepository() : base(DataStagingProcNames.SchedulingCalcMasterGLCodeDetailRepository)
        {
        }
        protected override List<SchedulingCalcMasterGLCodeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_HVARMaintgetGLItem_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingCalcMasterGLCodeEntity
                    {
                        ItemCode = a.Item_cd,
                        ItemDescription = a.Item_desc,
                        ReverseSign = a.RevSign,
                        GLIndicator = a.gl_id,
                    }).ToList();
        }
    }
}