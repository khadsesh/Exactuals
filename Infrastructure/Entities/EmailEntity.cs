using System.Collections.Generic;
using System.Runtime.Serialization;

namespace Infrastructure
{
    /// <summary>
    /// class for EmailEntity
    /// </summary>
    [DataContract]
    public class EmailEntity 
    {

        public EmailEntity()
        {
            EmailToList = new List<string>();
            EmailCCList = new List<string>();
        }
        [DataMember]
        public string EmailFrom { get; set; }
        [DataMember]
        public List<string> EmailToList { get; set; }
        [DataMember]
        public List<string> EmailCCList { get; set; }
        [DataMember]
        public string EmailSub { get; set; }
        [DataMember]
        public string Emailbody { get; set; }

    }
}
