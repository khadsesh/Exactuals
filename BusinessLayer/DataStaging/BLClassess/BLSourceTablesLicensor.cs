using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSourceTablesLicensor : IBLSourceTablesLicensor
    {
        private readonly ISourceTablesLicensorRepository _SourceTableLicensorRepo;
        private readonly ISourceTablesLicensorDetailRepository _SourceTableLicensorDetailRepo;
        private readonly ISourceTablesLicensorAUDRepository _SourceTableLicensorAUDRepo;

        public BLSourceTablesLicensor(
            ISourceTablesLicensorRepository SourceTableLicensorRepo,
            ISourceTablesLicensorDetailRepository SourceTableLicensorDetailRepo,
            ISourceTablesLicensorAUDRepository SourceTableLicensorAUDRepo
            )
        {
            _SourceTableLicensorRepo = SourceTableLicensorRepo;
            _SourceTableLicensorDetailRepo = SourceTableLicensorDetailRepo;
            _SourceTableLicensorAUDRepo = SourceTableLicensorAUDRepo;
        }
        public void Add(SourceTablesLicensorEntity newEntity, ExceptionMessage message)
        {
            _SourceTableLicensorAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add),
                                                            true, message);
        }

        public void Delete(SourceTablesLicensorEntity deleteEntity, ExceptionMessage message)
        {
            _SourceTableLicensorAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), true, message);
        }

        public SourceTablesLicensorEntity GetRecordDetail(SourceTablesLicensorEntity sourceTablesLicensorEntity, ExceptionMessage message)
        {
            MainViewModel<SourceTablesLicensorEntity> ModelData = _SourceTableLicensorDetailRepo.GetSPData(new
            {
                @Plicense_Cd = sourceTablesLicensorEntity.LicenseSourceCode,

            }, true, message);
            return ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null;
        }

        public List<SourceTablesLicensorEntity> GetRecordList(ExceptionMessage message)
        {
            return _SourceTableLicensorRepo.GetSPData(new object { }, true, message).EntityList;
        }

        public SourceTablesLicensorEntity Update(SourceTablesLicensorEntity updateEntity, ExceptionMessage message)
        {
            return (_SourceTableLicensorAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message)).Entity;
        }

        private object SetSaveUpdateParams(SourceTablesLicensorEntity entity, char action)
        {
            return new
            {
                @Plicense_source_Cd = entity.LicenseSourceCode,
                @Plicense_source_Desc = entity.LicenseSourceDescription,
                @PAction = action
            };
        }
    }

    public class BLSourceTablesLicense : IBLSourceTablesLicense
    {
        private readonly ISourceTablesLicenseRepository _SourceTableLicenseRepo;
        private readonly ISourceTablesLicenseDetailRepository _SourceTableLicenseDetailRepo;
        private readonly ISourceTablesLicenseAUDRepository _SourceTableLicenseAUDRepo;

        public BLSourceTablesLicense
            (
            ISourceTablesLicenseRepository SourceTableLicenseRepo,
            ISourceTablesLicenseDetailRepository SourceTableLicenseDetailRepo,
            ISourceTablesLicenseAUDRepository SourceTableLicenseAUDRepo
            )
        {
            _SourceTableLicenseRepo = SourceTableLicenseRepo;
            _SourceTableLicenseDetailRepo = SourceTableLicenseDetailRepo;
            _SourceTableLicenseAUDRepo = SourceTableLicenseAUDRepo;
        }
        public void Add(SourceTablesLicenseEntity newEntity, ExceptionMessage message)
        {
            _SourceTableLicenseAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(newEntity, BusinessUtilities.Add), true, message);
        }

        public SourceTablesLicenseEntity GetRecordDetail(SourceTablesLicenseEntity sourceTablesLicensorEntity, ExceptionMessage message)
        {
            MainViewModel<SourceTablesLicenseEntity> ModelData = _SourceTableLicenseDetailRepo.GetSPData(new
            {
                @Plicense_Cd = sourceTablesLicensorEntity.LicenseCode,
                @Plicense_id = sourceTablesLicensorEntity.LicenseId,
                @Plicense_Src_Cd = sourceTablesLicensorEntity.LicenseSourceCode
            }, true, message);
            return ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null;
        }

        public List<SourceTablesLicenseEntity> GetRecordList(SourceTablesLicenseEntity searchModel, ExceptionMessage message)
        {
            return _SourceTableLicenseRepo.GetSPData(new
            {
                @Plicense_source_Cd = searchModel.LicenseSourceCode,
                @PStart_license_Cd = searchModel.StartLicenseCode,
                @PSortType = searchModel.SortType,
                @PDir = searchModel.Direction,
                @POld_license_source_cd = searchModel.OldLicenseSourceCode,
                @POld_start_license_cd = searchModel.OldStartLicenseSourceCode,
                @POld_license_id = searchModel.OldLicenseId,
                @PDebug = DBNull.Value
            }, true, message).EntityList;
        }

        public SourceTablesLicenseEntity Update(SourceTablesLicenseEntity updateEntity, ExceptionMessage message)
        {
            return _SourceTableLicenseAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetSaveUpdateParams(SourceTablesLicenseEntity entity, char action)
        {
            return new
            {
                @Plicense_id = entity.LicenseId,
                @Plicense_source_Cd = entity.LicenseSourceCode,
                @Plicense_Cd = entity.LicenseCode,
                @Plicense_name = entity.LicenseName,
                @PEff_dt = entity.FormatedEffectiveDate,
                @PExp_dt = entity.FormatedExpireDate,
                @PAction = action
            };
        }
    }
}
