using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLReportsPictureRecon
    {
        ReportsPictureReconEntity GetRecordList(ReportsPictureReconEntity SearchContext, ExceptionMessage message);
        void Add(ReportsPictureReconEntity Addentity, ExceptionMessage message);
    }
}