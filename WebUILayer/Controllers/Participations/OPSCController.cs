using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Participations
{


    /*
    public class OPSCChecksController : PageController<OPSCCheckEntity>
    {

        private readonly IBLOPSC _BLLogicClass;

        public OPSCChecksController(IBLOPSC bLOPSC)
        {

            _BLLogicClass = bLOPSC;

        }


        protected override void InternalUpdateNewDetails(OPSCCheckEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddOPSCCheckEntity(newEntity, message);
        }

        
        protected override OPSCCheckEntity GetRecordDetail(OPSCCheckEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetOPSCCheck(searchContext, message);
        }



        protected override List<OPSCCheckEntity> GridSearch(OPSCCheckEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 150000;
            return _BLLogicClass.GetStatementChecks(SearchContext, message);
        }


    }
    */
    
    public class OPSCCheckController : GridController<OPSCCheckEntity, OPSCCheckEntity>
    {
        private readonly IBLOPSC _BLLogicClass;

        public OPSCCheckController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }

        protected override List<OPSCCheckEntity> GridSearch(OPSCCheckEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 150000;
            return new List<OPSCCheckEntity>();
        }


        protected override OPSCCheckEntity GetRecordDetail(OPSCCheckEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetOPSCCheck(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(OPSCCheckEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            OPSCStatmentDetailEntity statmentDetailEntity   = new OPSCStatmentDetailEntity();
            statmentDetailEntity.OPSCUpdateCheck            = newEntity;
            _BLLogicClass.AddOPSCCheckEntity(statmentDetailEntity, message);
        }




    }


    public class OPSCStatementQueueController : GridController<OPSCStatmentDetailEntity,OPSCStatmentQueueEntity>
    {

        private readonly IBLOPSC _BLLogicClass;


        public OPSCStatementQueueController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }
        

        protected override List<OPSCStatmentQueueEntity> GridSearch(OPSCStatmentDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 150000;
            return _BLLogicClass.GetStatementRecordList(SearchContext, message);
        }


        protected override OPSCStatmentDetailEntity GetRecordDetail(OPSCStatmentDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetStatementDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(OPSCStatmentDetailEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
                _BLLogicClass.UpdateOPSCFreeFormStatementEntity(newEntity, message);
        }



    }


    public class OPSCContractListController : GridController<OPSCContractDetailEntity, OPSCContractListEntity>
    {
        private readonly IBLOPSC _BLLogicClass;

        public OPSCContractListController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }


        protected override List<OPSCContractListEntity> GridSearch(OPSCContractDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);

            RowsLimit = 150000;

            return _BLLogicClass.GetContractRecordList(SearchContext, message);

        }

        protected override OPSCContractDetailEntity GetRecordDetail(OPSCContractDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);

            return _BLLogicClass.GetContractDetail(SearchContext, message);
        }


        protected override void InternalUpdateNewDetails(OPSCContractDetailEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddOPSCContractDetailEntity(newEntity, message);
        }

                
        protected override void InternalDeleteDetailsById(OPSCContractDetailEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.OPSCDeleteContract(newEntity, message);
        }




    }

    public class GenericExcelGenerationRequestController : GridController<GenericExcelGenerationRequest, GenericExcelGenerationRequest>
    {

        private readonly IBLOPSC _BLLogicClass;
        public GenericExcelGenerationRequestController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }

        protected override List<GenericExcelGenerationRequest> GridSearch(GenericExcelGenerationRequest SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 150000;
            List<GenericExcelGenerationRequest> lgens = new List<GenericExcelGenerationRequest>();
            return lgens;

        }

        protected override GenericExcelGenerationRequest GetRecordDetail(GenericExcelGenerationRequest SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            GenericExcelGenerationRequest mrequest = new GenericExcelGenerationRequest();
            return mrequest;
        }

        protected override void InternalUpdateNewDetails(GenericExcelGenerationRequest newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.SubmitGenericExcelGenerationRequest(newEntity, message);
        }


    }


    public class OPSCStatmentDetailController : PageController<OPSCStatmentDetailEntity>
    {
        private readonly IBLOPSC _BLLogicClass;

        public OPSCStatmentDetailController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }


        protected override List<OPSCStatmentDetailEntity> GridSearch(OPSCStatmentDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);

            RowsLimit = 150000;

            return _BLLogicClass.GetStatementDetailList(SearchContext, message);

        }

        protected override OPSCStatmentDetailEntity GetRecordDetail(OPSCStatmentDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);

            return _BLLogicClass.GetStatementDetailList(SearchContext, message)[0];
        }





    }


    public class OPSCContractDetailController : PageController<OPSCContractDetailEntity>
    {
        private readonly IBLOPSC _BLLogicClass;
        public OPSCContractDetailController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }
        
        protected override List<OPSCContractDetailEntity> GridSearch(OPSCContractDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 150000;
            return _BLLogicClass.GetContractDetailList(SearchContext, message);
        }

        protected override OPSCContractDetailEntity GetRecordDetail(OPSCContractDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetContractDetail(SearchContext, message);
        }
    }



    public class OPSCUsersRepositoryController : PageController<OPSCUsers>
    {
        private readonly IBLOPSC _BLLogicClass;
        public OPSCUsersRepositoryController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }

        protected override List<OPSCUsers> GridSearch(OPSCUsers SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 150000;
            return _BLLogicClass.GetOPSCUsers(SearchContext, message);
        }

        protected override OPSCUsers GetRecordDetail(OPSCUsers SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetOPSCUsers(SearchContext, message)[0];
        }
    }


    public class OPSCUsersByRoleRepositoryController : PageController<OPSCUsersByRole>
    {
        private readonly IBLOPSC _BLLogicClass;
        public OPSCUsersByRoleRepositoryController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }

        protected override List<OPSCUsersByRole> GridSearch(OPSCUsersByRole SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 150000;
            return _BLLogicClass.GetOPSCPrepUsers(SearchContext, message);
        }

        protected override OPSCUsersByRole GetRecordDetail(OPSCUsersByRole SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetOPSCMgrUsers(SearchContext, message)[0];
        }
    }

    public class OPSCPaymentTypeController : PageController<OPSCPaymentType>
    {
        private readonly IBLOPSC _BLLogicClass;
        public OPSCPaymentTypeController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }

        protected override List<OPSCPaymentType> GridSearch(OPSCPaymentType SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 150000;
            return _BLLogicClass.GetOPSCPaymentTypes(SearchContext, message);
        }

        protected override OPSCPaymentType GetRecordDetail(OPSCPaymentType SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetOPSCPaymentTypes(SearchContext, message)[0];
        }
    }




    //public class OPSCPriorityController : PageController<OPSCPriority>
    //{
    //    private readonly IBLOPSC _BLLogicClass;
    //    public OPSCPriorityController(IBLOPSC bLOPSC)
    //    {
    //        _BLLogicClass = bLOPSC;
    //    }

    //    protected override List<OPSCPriority> GridSearch(OPSCPriority SearchContext, ExceptionMessage message)
    //    {
    //        SetUserIdentity(message);
    //        RowsLimit = 150000;
    //        return _BLLogicClass.GetOPSCPriorites(SearchContext, message);
    //    }

    //    protected override OPSCPriority GetRecordDetail(OPSCPriority SearchContext, ExceptionMessage message)
    //    {
    //        SetUserIdentity(message);
    //        return _BLLogicClass.GetOPSCPriorites(SearchContext, message)[0];
    //    }
    //}



    public class OPSCScheduleTypeController : PageController<OPSCScheduleType>
    {
        private readonly IBLOPSC _BLLogicClass;
        public OPSCScheduleTypeController(IBLOPSC bLOPSC)
        {
            _BLLogicClass = bLOPSC;
        }

        protected override List<OPSCScheduleType> GridSearch(OPSCScheduleType SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RowsLimit = 150000;
            return _BLLogicClass.GetOPSCScheduletypes(SearchContext, message);
        }

        protected override OPSCScheduleType GetRecordDetail(OPSCScheduleType SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetOPSCScheduletypes(SearchContext, message)[0];
        }
    }


}