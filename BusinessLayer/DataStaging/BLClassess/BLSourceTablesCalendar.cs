using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    #region SourceTablesCalendar 
    public class BLSourceTablesCalendar : IBLSourceTablesCalendar
    {
        private readonly ISourceTablesCalendarRepository _SourceTablesCalendarRepository;
        private readonly ISourceTablesCalendarDetailRepository _SourceTablesCalendarDetailRepository;
        private readonly ISourceTablesCalendarAUDRepository _SourceTablesCalendarAUDRepository;

        public BLSourceTablesCalendar(ISourceTablesCalendarRepository SourceTablesCalendarRepo, ISourceTablesCalendarDetailRepository SourceTablesCalendarDetailRepo,
            ISourceTablesCalendarAUDRepository SourceTablesCalendarAUDRepo)
        {
            _SourceTablesCalendarRepository = SourceTablesCalendarRepo;
            _SourceTablesCalendarDetailRepository = SourceTablesCalendarDetailRepo;
            _SourceTablesCalendarAUDRepository = SourceTablesCalendarAUDRepo;
        }

        public List<SourceTablesCalendarEntity> GetRecordList(SourceTablesCalendarEntity searchContext, ExceptionMessage message)
        {
            return (_SourceTablesCalendarRepository.GetSPData(new { }, message)).EntityList;
        }

        public SourceTablesCalendarEntity GetRecordDetail(SourceTablesCalendarEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SourceTablesCalendarEntity> ModelData = _SourceTablesCalendarDetailRepository.GetSPData(new { @PCal_src_cd = searchContext.CalendarSourceCode }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SourceTablesCalendarEntity updateEntity, ExceptionMessage message)
        {
            object objParam = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            _SourceTablesCalendarAUDRepository.SaveUpdateDeleteSPData(objParam, true, message);
        }

        public SourceTablesCalendarEntity Update(SourceTablesCalendarEntity updateEntity, ExceptionMessage message)
        {
            object objParam = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            return _SourceTablesCalendarAUDRepository.SaveUpdateDeleteSPData(objParam, true, message).Entity;
        }

        private object SetSaveUpdateParams(SourceTablesCalendarEntity newEntity, char action)
        {
            return new
            {
                @Pcal_src_cd = newEntity.CalendarSourceCode,
                @Pcal_desc = newEntity.CalendarSourceDescription,
                @Pparis_map_ind = newEntity.ParisMappingIndicator,
                @Peff_dt = newEntity.EffectiveDate,
                @Pexp_dt = newEntity.ExpireDate,
                @PAction = action
            };
        }
    }
    #endregion

    #region SourceTablesCalendarDay 
    public class BLSourceTablesCalendarDay : IBLSourceTablesCalendarDay
    {
        private readonly ISourceTablesCalendarDayRepository _SourceTablesCalendarDayRepository;
        private readonly ISourceTablesCalendarDayDetailRepository _SourceTablesCalendarDayDetailRepository;
        private readonly ISourceTablesCalendarDayAUDRepository _SourceTablesCalendarDayAUDRepository;

        public BLSourceTablesCalendarDay(ISourceTablesCalendarDayRepository SourceTablesCalendarDayRepo, ISourceTablesCalendarDayDetailRepository SourceTablesCalendarDayDetailRepo,
            ISourceTablesCalendarDayAUDRepository SourceTablesCalendarDayAUDRepo)
        {
            _SourceTablesCalendarDayRepository = SourceTablesCalendarDayRepo;
            _SourceTablesCalendarDayDetailRepository = SourceTablesCalendarDayDetailRepo;
            _SourceTablesCalendarDayAUDRepository = SourceTablesCalendarDayAUDRepo;
        }

        public List<SourceTablesCalendarDayEntity> GetRecordList(SourceTablesCalendarDayEntity searchContext, ExceptionMessage message)
        {
            object objParam = new
            {
                @Pcal_src_cd = searchContext.CalendarSourceCode,
                @Pyear_id = DBNull.Value,
                @Pqtr_id = DBNull.Value,
                @Pmonth_id = DBNull.Value,
                @Pweek_id = DBNull.Value
            };
            MainViewModel<SourceTablesCalendarDayEntity> ModelData = _SourceTablesCalendarDayRepository.GetSPData(objParam, message);
            return ModelData.EntityList.Where(list => list.DayIdInt.ToString().IndexOf(searchContext.EffectiveYear) == 0).ToList();
        }

        public SourceTablesCalendarDayEntity GetRecordDetail(SourceTablesCalendarDayEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SourceTablesCalendarDayEntity> ModelData = _SourceTablesCalendarDayDetailRepository.GetSPData(new
            {
                @Pcal_src_cd = searchContext.CalendarSourceCode,
                @Pday_id = searchContext.DayIdInt
            }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SourceTablesCalendarDayEntity updateEntity, ExceptionMessage message)
        {
            object objParam = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            _SourceTablesCalendarDayAUDRepository.SaveUpdateDeleteSPData(objParam, true, message);
        }

        public SourceTablesCalendarDayEntity Update(SourceTablesCalendarDayEntity updateEntity, ExceptionMessage message)
        {
            object objParam = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            return _SourceTablesCalendarDayAUDRepository.SaveUpdateDeleteSPData(objParam, true, message).Entity;
        }

        public void Delete(SourceTablesCalendarDayEntity updateEntity, ExceptionMessage message)
        {
            object objParam = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            _SourceTablesCalendarDayAUDRepository.SaveUpdateDeleteSPData(objParam, true, message);
        }

        private object SetSaveUpdateParams(SourceTablesCalendarDayEntity newEntity, char action)
        {
            return new
            {
                @Pcal_src_cd = newEntity.CalendarSourceCode,
                @Pyear_id = DBNull.Value,
                @Pqtr_id = DBNull.Value,
                @Pmonth_id = DBNull.Value,
                @Pweek_id = DBNull.Value,
                @Pday_id = newEntity.DayId,
                @Pparis_day_id = newEntity.ParisDescription,
                @Pday_desc = newEntity.DayDescription,
                @Pyear_end_ind = Convert.ToInt32(newEntity.YearEndIndicator),
                @Pyear_end_close_ind = Convert.ToInt32(newEntity.YearEndCloseIndicator),
                @Pholiday_ind = Convert.ToInt32(newEntity.HolidayFlagIndicator),
                @Pqtr_end_ind = Convert.ToInt32(newEntity.QtrEndIndicator),
                @Pqtr_end_close_ind = Convert.ToInt32(newEntity.QtrEndCloseIndicator),
                @Pmth_end_ind = Convert.ToInt32(newEntity.MonthEndIndicator),
                @Pmth_end_close_ind = Convert.ToInt32(newEntity.MonthEndCloseIndicator),
                @Pweek_end_ind = Convert.ToInt32(newEntity.WeekEndIndicator),
                @Pweek_end_close_ind = Convert.ToInt32(newEntity.WeekEndCloseIndicator),
                @PAction = action
            };
        }
    }
    #endregion
}