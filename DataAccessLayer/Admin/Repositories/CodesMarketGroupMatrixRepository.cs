using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;



namespace DataAccessLayer.Admin.Repositories
{
    public class CodesMarketMatrixResidualRepository : GenericSPRepository<CodesMarketGroupMatrixEntity, npc_sp_com_getmkt_matrix_Result>, ICodesMarketMatrixResidualRepository
    {
        public CodesMarketMatrixResidualRepository() : base(AdminProcNames.CodesMarketMatrixResidualRepository)
        {

        }

        protected override List<CodesMarketGroupMatrixEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_matrix_Result> spResult)
        {
            List<CodesMarketGroupMatrixEntity> objCodesMarketGroupMatrixList = new List<CodesMarketGroupMatrixEntity>();

            objCodesMarketGroupMatrixList = (from a in spResult
                                             select new CodesMarketGroupMatrixEntity
                                             {
                                                 MadeForMarketCode = a.mfm_cd,
                                                 MadeForMarketDescription = a.mfm_desc,
                                                 ReleaseToMarketGroupCode = a.r2m_group_cd,
                                                 ReleaseToMarketGroupDescription = a.r2m_group_desc
                                             }).ToList();
            return objCodesMarketGroupMatrixList;
        }
    }

    public class CodesMarketMatrixParticipantRepository : GenericSPRepository<CodesMarketGroupMatrixEntity, npc_sp_com_getmkt_grpmatrix_Result>, ICodesMarketMatrixParticipantRepository
    {
        public CodesMarketMatrixParticipantRepository() : base(AdminProcNames.CodesMarketMatrixParticipantRepository)
        {

        }

        protected override List<CodesMarketGroupMatrixEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_grpmatrix_Result> spResult)
        {
            List<CodesMarketGroupMatrixEntity> objCodesMarketGroupMatrixList = new List<CodesMarketGroupMatrixEntity>();

            objCodesMarketGroupMatrixList = (from a in spResult
                                             select new CodesMarketGroupMatrixEntity
                                             {
                                                 MadeForMarketCode = a.mfm_cd,
                                                 MadeForMarketDescription = a.mfm_desc,
                                                 ReleaseToMarketGroupCode = a.r2m_group_cd,
                                                 ReleaseToMarketGroupDescription = a.r2m_group_desc
                                             }).ToList();
            return objCodesMarketGroupMatrixList;
        }
    }

    public class CodesMarketMatrixParticipantAUDRepository : GenericSPRepository<CodesMarketGroupMatrixEntity, npc_sp_com_getmkt_grpmatrix_Result>, ICodesMarketMatrixParticipantAUDRepository
    {
        public CodesMarketMatrixParticipantAUDRepository() : base(AdminProcNames.CodesMarketMatrixParticipantAUDRepository)
        {

        }
    }

    public class CodesMarketMatrixResidualAUDRepository : GenericSPRepository<CodesMarketGroupMatrixEntity, npc_sp_com_getmkt_grpmatrix_Result>, ICodesMarketMatrixResidualAUDRepository
    {
        public CodesMarketMatrixResidualAUDRepository() : base(AdminProcNames.CodesMarketMatrixResidualAUDRepository)
        {

        }
    }

}