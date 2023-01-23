using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLMappingTablesHVMarket : IBLMappingTablesHVMarket
    {
        private readonly IMappingTablesHVMarketRepository _MappingTablesHVMarketRepo;
        private readonly IMappingTablesHVMarketDetailRepository _MappingTablesHVMarketDetailRepo;
        private readonly IMappingTablesHVMarketAUDRepository _MappingTablesHVMarketAUDRepo;

        public BLMappingTablesHVMarket(IMappingTablesHVMarketRepository MappingTablesHVMarketRepo, IMappingTablesHVMarketDetailRepository MappingTablesHVMarketDetailRepo, IMappingTablesHVMarketAUDRepository MappingTablesHVMarketAUDRepo)
        {
            _MappingTablesHVMarketRepo = MappingTablesHVMarketRepo;
            _MappingTablesHVMarketDetailRepo = MappingTablesHVMarketDetailRepo;
            _MappingTablesHVMarketAUDRepo = MappingTablesHVMarketAUDRepo;
        }

        public List<MappingTablesHVMarketEntity> GetRecordList(MappingTablesHVMarketEntity searchContext, ExceptionMessage message)
        {
            return _MappingTablesHVMarketRepo.GetSPData(new { }, true, message).EntityList;
        }

        public MappingTablesHVMarketEntity GetRecordDetail(MappingTablesHVMarketEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<MappingTablesHVMarketEntity> ModelData = _MappingTablesHVMarketDetailRepo.GetSPData(
              new
              {
                  @Psap_mrkt_cd = searchContext.SapMarketCode,
              }, true, message);

            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public MappingTablesHVMarketEntity Update(MappingTablesHVMarketEntity mappingTablesHVMarketEntity, ExceptionMessage message)
        {
            return _MappingTablesHVMarketAUDRepo.SaveUpdateDeleteSPData(
           new
           {
               @Psap_mrkt_cd = mappingTablesHVMarketEntity.SapMarketCode,
               @Pold_coll_type = mappingTablesHVMarketEntity.OldCollectionType,
               @Pcoll_type = mappingTablesHVMarketEntity.CollectionType,
               @Pold_rev_type = mappingTablesHVMarketEntity.OldRevenueType,
               @Prev_type = mappingTablesHVMarketEntity.RevenueType,
               @Polddist_channel_id = mappingTablesHVMarketEntity.OldDistributionChannelId,
               @Pnewdist_channel_id = mappingTablesHVMarketEntity.DistributionChannelId
           }, true, message).Entity;
        }
    }
}