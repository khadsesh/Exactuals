using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLFinancialDBLocation : IBLFinancialDBLocation
    {
        private readonly IFinancialDBLocationRepository _FinancialDBLocationRepo;
        private readonly IFinancialDBLocationDetailRepository _FinancialDBLocationDetailRepo;
        private readonly IFinancialDBLocationAUDRepository _FinancialDBLocationAUDRepo;

        public BLFinancialDBLocation(IFinancialDBLocationRepository FinancialDBLocationRepo, IFinancialDBLocationDetailRepository FinancialDBLocationDetailRepo, IFinancialDBLocationAUDRepository FinancialDBLocationAUDRepo)
        {
            _FinancialDBLocationRepo = FinancialDBLocationRepo;
            _FinancialDBLocationDetailRepo = FinancialDBLocationDetailRepo;
            _FinancialDBLocationAUDRepo = FinancialDBLocationAUDRepo;
        }

        public List<FinancialDBLocationEntity> GetFinancialDBLocationList(FinancialDBLocationEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Ptype_ind = searchContext.TypeIndex,
            };
            MainViewModel<FinancialDBLocationEntity> ModelData = _FinancialDBLocationRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public FinancialDBLocationEntity GetFinancialDBLocationDetail(FinancialDBLocationEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pdb_location_cd = searchContext.DbLocationCode,
               
            };
            MainViewModel<FinancialDBLocationEntity> ModelData = _FinancialDBLocationDetailRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }
        public void AddFinancialDBLocation(FinancialDBLocationEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            MainViewModel<FinancialDBLocationEntity> ModelData = _FinancialDBLocationAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public FinancialDBLocationEntity UpdateFinancialDBLocation(FinancialDBLocationEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new object();
            objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<FinancialDBLocationEntity> ModelData = _FinancialDBLocationAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(FinancialDBLocationEntity newEntity, char v)
        {
            object objparams = new
            {
                @Pdb_location_cd    = newEntity.DbLocationCode,
                @Pdb_location_desc  = newEntity.DbLocationDescription,
                @Pgetvalue_ind      = newEntity.ValueIndex == true ? 1 : 0,
                @Ptable_name        = newEntity.TableName,
                @Pcolumn_name       = newEntity.ColumnName,
                @Puom_cd            = newEntity.UomCode,
                @PAction            = v
            };
            return objparams;
        }

        public void DeleteFinancialDBLocation(FinancialDBLocationEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            MainViewModel<FinancialDBLocationEntity> ModelData = _FinancialDBLocationAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

    }
}
