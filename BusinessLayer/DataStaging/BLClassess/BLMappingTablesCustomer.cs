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
    public class BLMappingTablesCustomer : IBLMappingTablesCustomer
    {
        private readonly IMappingTablesCustomerRepository _MappingTablesCustomerRepo;
        private readonly IMappingTablesCustomerDetailRepository _MappingTablesCustomerDetailRepo;
        private readonly IMappingTablesCustomerAUDRepository _MappingTablesCustomerAUDRepo;

        public BLMappingTablesCustomer(IMappingTablesCustomerRepository MappingTablesCustomerRepo, IMappingTablesCustomerDetailRepository MappingTablesCustomerDetailRepo, IMappingTablesCustomerAUDRepository MappingTablesCustomerAUDRepo)
        {
            _MappingTablesCustomerRepo = MappingTablesCustomerRepo;
            _MappingTablesCustomerDetailRepo = MappingTablesCustomerDetailRepo;
            _MappingTablesCustomerAUDRepo = MappingTablesCustomerAUDRepo;

        }

        public List<MappingTablesCustomerEntity> GetRecordList(MappingTablesCustomerEntity searchContext, ExceptionMessage message)
        {
            return _MappingTablesCustomerRepo.GetSPData(new { @ind = searchContext.GridIndicator, @Pinput_date = searchContext.EffectiveDate }, true, message).EntityList;
        }

        public MappingTablesCustomerEntity GetRecordDetail(MappingTablesCustomerEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<MappingTablesCustomerEntity> ModelData = _MappingTablesCustomerDetailRepo.GetSPData(new
            {
                @Pcust_nbr = searchContext.CustomerNumber,
                @Pdata_origin_source_cd = searchContext.DataOriginSourceCode,
                @Pdata_origin_cd = searchContext.DataOriginCode
            }, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(MappingTablesCustomerEntity updateEntity, ExceptionMessage message)
        {
            _MappingTablesCustomerAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public MappingTablesCustomerEntity Update(MappingTablesCustomerEntity updateEntity, ExceptionMessage message)
        {
            return _MappingTablesCustomerAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetSaveUpdateParams(MappingTablesCustomerEntity newEntity, char action)
        {
            return new
            {
                @Pcust_no = newEntity.CustomerNumber,
                @Pdata_origin_source_cd = newEntity.DataOriginSourceCode,
                @Pdata_origin_cd = newEntity.DataOriginCode,
                @Pxref_eff_dt = newEntity.XrefEffectiveDate,
                @Pxref_exp_dt = newEntity.XrefExpireDate,
                @PAction = action
            };
        }
    }
}