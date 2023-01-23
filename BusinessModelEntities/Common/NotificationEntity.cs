namespace BusinessModelEntities.CommonEntity
{
    public class NotificationEntity
    {
        public string Title { get; set; }
        public string Details { get; set; }
        public string URL { get; set; }
        public string FromDate { get; set; }
        public string EndDate { get; set; }
        public bool isActive { get; set; }
    }
}
