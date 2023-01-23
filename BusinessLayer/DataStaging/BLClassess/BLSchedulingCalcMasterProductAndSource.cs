using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSchedulingCalcMasterProductAndSource : IBLSchedulingCalcMasterProductAndSource
    {
        private readonly ISchedulingCalcMasterProductAndSourceRepository _SchedulingCalcMasterProductAndSourceRepo;
        private readonly ISchedulingCalcMasterProductAndSourceAUDRepository _SchedulingCalcMasterProductAndSourceAUDRepo;

        public BLSchedulingCalcMasterProductAndSource(ISchedulingCalcMasterProductAndSourceRepository SchedulingCalcMasterProductAndSourceRepo, ISchedulingCalcMasterProductAndSourceAUDRepository SchedulingCalcMasterProductAndSourceAUDRepo)
        {
            _SchedulingCalcMasterProductAndSourceRepo = SchedulingCalcMasterProductAndSourceRepo;
            _SchedulingCalcMasterProductAndSourceAUDRepo = SchedulingCalcMasterProductAndSourceAUDRepo;
        }

        public List<SchedulingCalcMasterProductAndSourceEntity> GetRecordList(SchedulingCalcMasterProductAndSourceEntity SearchContext, ExceptionMessage message)
        {
            return _SchedulingCalcMasterProductAndSourceRepo.GetSPData(new
            {
                @Source = SearchContext.Source,
                @Win = SearchContext.WindowName,
                @PriPeriod = SearchContext.WindowName.Trim().ToUpper() == "PROD" ? null : SearchContext.PriorPeriod
            }, message).EntityList;
        }

        public SchedulingCalcMasterProductAndSourceEntity Update(SchedulingCalcMasterProductAndSourceEntity entity, ExceptionMessage message)
        {
            string[] strarray = new string[5];
            strarray = BusinessUtilities.SplitString(entity.Group, 7500, strarray.Length, entity.Deliminator);
            return _SchedulingCalcMasterProductAndSourceAUDRepo.SaveUpdateDeleteSPData(new
            {
                @Group = strarray[0],
                @Group1 = strarray[1],
                @Group2 = strarray[2],
                @Group3 = strarray[3],
                @Group4 = strarray[4],
                @deliminator = entity.Deliminator,
                @Source = entity.Source,
                @Win = entity.WindowName,
                @SelAll = entity.SelAll,
                @PriPeriod = entity.WindowName.Trim().ToUpper() == "PROD" ? null : entity.PriorPeriod
            }, true, message).Entity;
        }
    }
}