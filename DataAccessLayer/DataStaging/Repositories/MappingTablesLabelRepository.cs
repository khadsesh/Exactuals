using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class MappingTablesLabelRepository : GenericSPRepository<MappingTablesLabelEntity, npc_sp_stg_getmap_labellst_Result>, IMappingTablesLabelRepository
    {
        public MappingTablesLabelRepository() : base(DataStagingProcNames.MappingTablesLabelRepository)
        {
        }

        protected override List<MappingTablesLabelEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_labellst_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesLabelEntity
                    {
                        FormatCode = a.format_cd,
                        FormatDescription = a.format_desc,
                        LabelCode = a.label_cd,
                        LabelDescription = a.label_desc,
                        ParisCode = a.paris_cd,
                        ParisDescription = a.paris_desc,
                    }).ToList();
        }
    }

    public class MappingTablesLabelDetailRepository : GenericSPRepository<MappingTablesLabelEntity, npc_sp_stg_getmap_labeldtl_Result>, IMappingTablesLabelDetailRepository
    {
        public MappingTablesLabelDetailRepository() : base(DataStagingProcNames.MappingTablesLabelDetailRepository)
        {
        }

        protected override List<MappingTablesLabelEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_labeldtl_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesLabelEntity
                    {
                        FormatCode = a.format_cd,
                        FormatDescription = a.format_desc,
                        LabelCode = a.label_cd_1,
                        LabelDescription = a.label_desc,
                        XrefLabelCode = a.label_cd_2,
                        ParisCode = a.created_by,
                        ParisDescription = a.No_Column_Name,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.No_Column_Name1,
                    }).ToList();
        }
    }

    public class MappingTablesLabelAUDRepository : GenericSPRepository<MappingTablesLabelEntity, npc_sp_stg_updmap_labeldetail_Result>, IMappingTablesLabelAUDRepository
    {
        public MappingTablesLabelAUDRepository() : base(DataStagingProcNames.MappingTablesLabelAUDRepository)
        {
        }
    }
}