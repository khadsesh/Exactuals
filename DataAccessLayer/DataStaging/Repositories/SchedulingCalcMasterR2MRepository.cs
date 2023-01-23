using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SchedulingCalcMasterR2MRepository : GenericSPRepository<SchedulingCalcMasterR2MEntity, npc_sp_stg_HVARMaintR2MScreenData_Result>,ISchedulingCalcMasterR2MRepository
    {
        public SchedulingCalcMasterR2MRepository() : base(DataStagingProcNames.SchedulingCalcMasterR2MRepository)
        {
        }

        protected override List<SchedulingCalcMasterR2MEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_HVARMaintR2MScreenData_Result> spResult)
        {
            List<SchedulingCalcMasterR2MEntity> objSchedulingCalcMasterR2MList = new List<SchedulingCalcMasterR2MEntity>();
            objSchedulingCalcMasterR2MList = (from a in spResult
                                        select new SchedulingCalcMasterR2MEntity
                                        {
                                            Source = a.Source,
                                            R2MCode = a.r2m_cd,
                                            R2MDescription=a.r2m_desc,
                                            Deliminator = a.deliminator,
                                            SaveMode = a.Save,
                                            Checked=a.Checked,
                                            SelectAll = a.SelAll
                                        }).ToList();
            return objSchedulingCalcMasterR2MList;
        }
    }
}