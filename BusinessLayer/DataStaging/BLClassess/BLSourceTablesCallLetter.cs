using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSourceTablesCallLetter : IBLSourceTablesCallLetter
    {
        private readonly ISourceTablesCallLetterRepository _SourceTablesCallLetterRepository;
        private readonly ISourceTablesCallLetterDetailRepository _SourceTablesCallLetterDetailRepository;
        private readonly ISourceTablesCallLetterAUDRepository _SourceTablesCallLetterAUDRepository;

        public BLSourceTablesCallLetter(ISourceTablesCallLetterRepository SourceTablesCallLetterRepo, ISourceTablesCallLetterDetailRepository SourceTablesCallLetterDetailRepo,
            ISourceTablesCallLetterAUDRepository SourceTablesCallLetterAUDRepo)
        {
            _SourceTablesCallLetterRepository = SourceTablesCallLetterRepo;
            _SourceTablesCallLetterDetailRepository = SourceTablesCallLetterDetailRepo;
            _SourceTablesCallLetterAUDRepository = SourceTablesCallLetterAUDRepo;
        }

        public List<SourceTablesCallLetterEntity> GetRecordList(SourceTablesCallLetterEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SourceTablesCallLetterEntity> ModelData = _SourceTablesCallLetterRepository.GetSPData(new { }, message);
            if (string.IsNullOrEmpty(searchContext.R2MCode))
                return ModelData.EntityList;
            else
                return ModelData.EntityList.Where(list => list.R2MCode == searchContext.R2MCode).ToList();
        }

        public SourceTablesCallLetterEntity GetRecordDetail(SourceTablesCallLetterEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SourceTablesCallLetterEntity> ModelData = _SourceTablesCallLetterDetailRepository.GetSPData(new { @Pcall_letter_id = searchContext.CallLetterId }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SourceTablesCallLetterEntity updateEntity, ExceptionMessage message)
        {
            _SourceTablesCallLetterAUDRepository.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public SourceTablesCallLetterEntity Update(SourceTablesCallLetterEntity updateEntity, ExceptionMessage message)
        {
            return (_SourceTablesCallLetterAUDRepository.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message)).Entity;
        }

        private object SetSaveUpdateParams(SourceTablesCallLetterEntity newEntity, char action)
        {
            return new
            {
                @Pcall_letter_id = newEntity.CallLetterId,
                @Pcall_letter_cd = newEntity.CallLetterCode,
                @Pcall_letter_desc = newEntity.CallLetterDescription,
                @Peff_dt = newEntity.EffectiveDate,
                @Pexp_dt = newEntity.ExpireDate,
                @Pr2m_cd = newEntity.R2MCode,
                @PAction = action
            };
        }
    }
}