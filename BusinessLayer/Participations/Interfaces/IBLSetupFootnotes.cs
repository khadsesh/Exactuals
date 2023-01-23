using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLSetupFootnotes
    {
        List<SetupFootnotesEntity> GetRecordList(SetupFootnotesEntity searchContext, ExceptionMessage message);        
        void Add(SetupFootnotesEntity entity, ExceptionMessage message);
        SetupFootnotesEntity Update(SetupFootnotesEntity entity, ExceptionMessage message);
        SetupFootnotesEntity Delete(SetupFootnotesEntity deleteEntity, ExceptionMessage message);
        SetupFootnotesEntity Resequence(SetupFootnotesEntity entity, ExceptionMessage message);
    }
}