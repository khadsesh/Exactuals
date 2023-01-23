using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.BLClasses
{
    public class BLProcessHVAllocation : IBLProcessHVAllocation
    {
        private readonly IProcessHVAllocationRepository _ProcessHVAllocationRepo;
        private readonly IProcessHVAllocationDetailRepository _ProcessHVAllocationDetailRepo;
        private readonly IProcessHVAllocationAUDRepository _ProcessHVAllocationAUDRepo;

        public BLProcessHVAllocation
            (IProcessHVAllocationRepository ProcessHVAllocationRepo, IProcessHVAllocationDetailRepository ProcessHVAllocationDetailRepo, IProcessHVAllocationAUDRepository ProcessHVAllocationAUDRepo)
        {
            _ProcessHVAllocationRepo = ProcessHVAllocationRepo;
            _ProcessHVAllocationDetailRepo = ProcessHVAllocationDetailRepo;
            _ProcessHVAllocationAUDRepo = ProcessHVAllocationAUDRepo;
        }

        public List<ProcessHVAllocationEntity> GetRecordList(ProcessHVAllocationEntity searchContext, ExceptionMessage message)
        {
            return _ProcessHVAllocationRepo.GetSPData(new { }, false, message).EntityList;
        }

        public ProcessHVAllocationEntity GetRecordDetail(ProcessHVAllocationEntity searchContext, ExceptionMessage message)
        {
            ProcessHVAllocationEntity ModelData = new ProcessHVAllocationEntity();
            ModelData.ProcessHVAllocationDetail = _ProcessHVAllocationDetailRepo.GetSPData(new { @psource_product_id = searchContext.SourceProductId }, false, message, true).EntityList;
            return ModelData;
        }

        public void Add(ProcessHVAllocationEntity addEntity, ExceptionMessage message)
        {
            _ProcessHVAllocationAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), false, message);
        }

        public ProcessHVAllocationEntity Update(ProcessHVAllocationEntity updateEntity, ExceptionMessage message)
        {
            return _ProcessHVAllocationAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), false, message).Entity;
        }

        public ProcessHVAllocationEntity Delete(ProcessHVAllocationEntity deleteEntity, ExceptionMessage message)
        {
            return _ProcessHVAllocationAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), false, message).Entity;
        }

        private object SetParams(ProcessHVAllocationEntity entity, char action)
        {
            return new
            {
                @psource_product_id = entity.SourceProductId,
                @prow_str = entity.AllocationDetail.ToDatabaseValue(),
                @paction = action
            };
        }
    }
}
