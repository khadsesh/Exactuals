using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using BusinessModelEntities.HelperClasses;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSchedulingCalcMasterGLCode : IBLSchedulingCalcMasterGLCode
    {
        private readonly ISchedulingCalcMasterGLCodeRepository _SchedulingCalcMasterGLCodeRepo;
        private readonly ISchedulingCalcMasterGLCodeAUDRepository _SchedulingCalcMasterGLCodeAUDRepo;
        private readonly ISchedulingCalcMasterGLCodeDetailRepository _SchedulingCalcMasterGLCodeDetailRepo;
        private readonly ISchedulingCalcMasterGLCodeItemCodeRepository _SchedulingCalcMasterGLCodeItemCodeRepo;
        private readonly ISchedulingCalcMasterGLCodeItemCodeAUDRepository _SchedulingCalcMasterGLCodeItemAUDCodeRepo;
        private readonly ISchedulingCalcMasterGLCodeSearchGLCodeforAddRepository _SchedulingCalcMasterGLCodeSearchGLCodeforAddRepository;

        public BLSchedulingCalcMasterGLCode(
            ISchedulingCalcMasterGLCodeRepository SchedulingCalcMasterGLCodeRepo,
            ISchedulingCalcMasterGLCodeAUDRepository SchedulingCalcMasterGLCodeAUDRepo,
            ISchedulingCalcMasterGLCodeDetailRepository SchedulingCalcMasterGLCodeDetailRepo,
            ISchedulingCalcMasterGLCodeItemCodeRepository SchedulingCalcMasterGLCodeItemCodeRepo,
            ISchedulingCalcMasterGLCodeItemCodeAUDRepository SchedulingCalcMasterGLCodeItemCodeAUDRepo,
            ISchedulingCalcMasterGLCodeSearchGLCodeforAddRepository SchedulingCalcMasterGLCodeSearchGLCodeforAddRepository
            )
        {
            _SchedulingCalcMasterGLCodeRepo = SchedulingCalcMasterGLCodeRepo;
            _SchedulingCalcMasterGLCodeDetailRepo = SchedulingCalcMasterGLCodeDetailRepo;
            _SchedulingCalcMasterGLCodeItemCodeRepo = SchedulingCalcMasterGLCodeItemCodeRepo;
            _SchedulingCalcMasterGLCodeItemAUDCodeRepo = SchedulingCalcMasterGLCodeItemCodeAUDRepo;
            _SchedulingCalcMasterGLCodeAUDRepo = SchedulingCalcMasterGLCodeAUDRepo;
            _SchedulingCalcMasterGLCodeSearchGLCodeforAddRepository = SchedulingCalcMasterGLCodeSearchGLCodeforAddRepository;
        }

        public List<SchedulingCalcMasterGLCodeEntity> GetRecordList(SchedulingCalcMasterGLCodeEntity schedulingCalcMasterGLCodeEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Psrc_cd = schedulingCalcMasterGLCodeEntity.Source,
                @gl_Item = DBNull.Value,
                @RevSign = DBNull.Value,
                @mode = DBNull.Value,
                @ID = DBNull.Value
            };
            return _SchedulingCalcMasterGLCodeRepo.GetSPData(objparams, true, message).EntityList;
        }

        public SchedulingCalcMasterGLCodeEntity GetRecordDetail(SchedulingCalcMasterGLCodeEntity schedulingCalcMasterGLCodeEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pitem_Cd = DBNull.Value,
                @Pitem_Desc = schedulingCalcMasterGLCodeEntity.ItemDescription,
                @Pitem_category_Cd = schedulingCalcMasterGLCodeEntity.ItemCategoryCode,
                @PModuleType = schedulingCalcMasterGLCodeEntity.ModuleType,
                @Pstmt_id = DBNull.Value,
                @pgl_ind = schedulingCalcMasterGLCodeEntity.GLIND,
                @Pgl_Cd = DBNull.Value,
                @Mode = schedulingCalcMasterGLCodeEntity.Flag,
                @Item = schedulingCalcMasterGLCodeEntity.ItemCode,
                @Source = schedulingCalcMasterGLCodeEntity.Source
            };
            MainViewModel<SchedulingCalcMasterGLCodeEntity> ModelData = _SchedulingCalcMasterGLCodeDetailRepo.GetSPData(objparams, message);            
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SchedulingCalcMasterGLCodeEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            _SchedulingCalcMasterGLCodeAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public SchedulingCalcMasterGLCodeEntity Update(SchedulingCalcMasterGLCodeEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new object();
            if (updateEntity.Flag == ActionFlags.Update)
            {
                objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            }
            else if (updateEntity.Flag == ActionFlags.Update)
            {
                objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            }
            return _SchedulingCalcMasterGLCodeAUDRepo.SaveUpdateDeleteSPData(objparams, true, message).Entity;
        }

        public SchedulingCalcMasterGLCodeEntity GetUpdateSchedulingCalcMasterGLCodeItemCode(SchedulingCalcMasterGLCodeEntity schedulingCalcMasterGLCodeEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @OPGLCode = DBNull.Value,
                @Source = schedulingCalcMasterGLCodeEntity.Source
            };
            MainViewModel<SchedulingCalcMasterGLCodeEntity> ModelData = _SchedulingCalcMasterGLCodeItemCodeRepo.GetSPData(objparams, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Delete(SchedulingCalcMasterGLCodeEntity deleteEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete);
            _SchedulingCalcMasterGLCodeAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public void SchedulingCalcMasterGLCodeAddGLItemCode(SchedulingCalcMasterGLCodeEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @OPGLCode = updateEntity.GLItemCode,
                @Source = updateEntity.Source
            };
            _SchedulingCalcMasterGLCodeItemAUDCodeRepo.SaveUpdateDeleteSPData(objparams, message);
        }

        public SchedulingCalcMasterGLCodeEntity SchedulingCalcMasterGLCodeUpdateGLItemCode(SchedulingCalcMasterGLCodeEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @OPGLCode = updateEntity.GLItemCode,
                @Source = updateEntity.Source
            };
            return _SchedulingCalcMasterGLCodeItemAUDCodeRepo.SaveUpdateDeleteSPData(objparams, message).Entity;
        }

        private object SetSaveUpdateParams(SchedulingCalcMasterGLCodeEntity newEntity, char v)
        {
            object objparams = new
            {
                @Psrc_cd = newEntity.Source,
                @gl_Item = newEntity.ItemCode,
                @RevSign = newEntity.ReverseSign,
                @mode = v,
                @ID = newEntity.HvArCalcRulesGLId
            };
            return objparams;
        }

        public List<SchedulingCalcMasterGLCodeEntity> GetSchedulingCalcMasterGLCodeDetailforAddRepository(SchedulingCalcMasterGLCodeEntity schedulingCalcMasterGLCodeEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pitem_Cd = schedulingCalcMasterGLCodeEntity.ItemCode,
                @Pitem_Desc = schedulingCalcMasterGLCodeEntity.ItemDescription,
                @Pitem_category_Cd = schedulingCalcMasterGLCodeEntity.ItemCategoryCode,
                @PModuleType = schedulingCalcMasterGLCodeEntity.ModuleType,
                @Pstmt_id = DBNull.Value,
                @pgl_ind = schedulingCalcMasterGLCodeEntity.GLIND,
                @Pgl_Cd = schedulingCalcMasterGLCodeEntity.GLCode,
                @Mode = BusinessUtilities.Add,
                @Item = DBNull.Value,
                @Source = schedulingCalcMasterGLCodeEntity.Source
            };
            return _SchedulingCalcMasterGLCodeSearchGLCodeforAddRepository.GetSPData(objparams, message).EntityList;
        }
    }
}
