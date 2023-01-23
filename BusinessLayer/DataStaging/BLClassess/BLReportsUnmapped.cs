using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLReportsUnmapped : IBLReportsUnmapped
    {
        private readonly IReportsUnmappedRepository _ReportsUnmappedRepo;
        private readonly IReportsUnmappedEmailRepository _ReportsUnmappedEmailRepo;
        private const int SummaryNotDetail = 1;

        public BLReportsUnmapped(IReportsUnmappedRepository ReportsUnmappedRepo, IReportsUnmappedEmailRepository ReportsUnmappedEmailRepo)
        {
            _ReportsUnmappedRepo = ReportsUnmappedRepo;
            _ReportsUnmappedEmailRepo = ReportsUnmappedEmailRepo;
        }

        public List<ReportsUnmappedEntity> GetRecordList(ReportsUnmappedEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PRepSrcType = searchContext.SourceIndicator,
                @PSourceCd = searchContext.SourceCode,
                @PGlSourceCd = searchContext.GlSourceCode,
                @PSortValue = searchContext.SortType,
                @SummaryNotDetail = SummaryNotDetail,
                @EndDay = searchContext.FormattedPeriodEndDate,
                @ItemMapInd = Convert.ToInt32(searchContext.ItemMappingIndicator),
            };
            return _ReportsUnmappedRepo.GetSPData(objparams, true, message).EntityList;
        }

        public void ReportsUnmappedEmail(ReportsUnmappedEntity searchContext, ExceptionMessage message)
        {
            object objoutputparams = new
            {
                @PStatusCode = -1,
                @PMsg = "",
            };
            object objparams = new
            {
                @Pdbase_name = searchContext.DatabaseName,
                @Puser_id = searchContext.UserName,
                @PRepSrcType = searchContext.SourceIndicator,
                @PSourceCd = searchContext.SourceCode,
                @PGlSourceCd = searchContext.GlSourceCode,
                @PSortValue = searchContext.SortType,
                @PSummaryNotDetail = SummaryNotDetail,
                @EndDate = searchContext.FormattedPeriodEndDate,
                @ItemMapInd =searchContext.ItemMappingIndicator
            };
            _ReportsUnmappedEmailRepo.GetSPData(objparams, objoutputparams, message);
        }
    }
}