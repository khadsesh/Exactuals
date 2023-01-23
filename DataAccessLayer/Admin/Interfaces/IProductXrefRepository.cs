using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IProductXrefRepository : IGenericSPRepository<ProductXrefEntity, npc_sp_com_getprd_keyxref_Result> { }   
    public interface IProductXrefUpdateRepository : IGenericSPRepository<ProductXrefEntity, npc_sp_com_updprd_keyxrefdtl_Result> { }

}