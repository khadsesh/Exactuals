IF  EXISTS (SELECT * FROM sys.foreign_keys WHERE object_id = OBJECT_ID(N'[dbo].[FK__tc_user_p__syste__21E7489E]') AND parent_object_id = OBJECT_ID(N'[dbo].[tc_user_preference]'))
ALTER TABLE [dbo].[tc_user_preference] DROP CONSTRAINT [FK__tc_user_p__syste__21E7489E]
GO
IF  EXISTS (SELECT * FROM sys.foreign_keys WHERE object_id = OBJECT_ID(N'[dbo].[FK__tc_user_p__syste__20F32465]') AND parent_object_id = OBJECT_ID(N'[dbo].[tc_user_preference]'))
ALTER TABLE [dbo].[tc_user_preference] DROP CONSTRAINT [FK__tc_user_p__syste__20F32465]
GO
/****** Object:  Table [dbo].[tc_user_preference]    Script Date: 12/14/2017 7:18:48 PM ******/
IF  EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[tc_user_preference]') AND type in (N'U'))
DROP TABLE [dbo].[tc_user_preference]
GO
/****** Object:  StoredProcedure [dbo].[npc_sp_com_tc_user_preference]    Script Date: 12/14/2017 7:18:48 PM ******/
IF  EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[npc_sp_com_tc_user_preference]') AND type in (N'P', N'PC'))
DROP PROCEDURE [dbo].[npc_sp_com_tc_user_preference]
GO
/****** Object:  StoredProcedure [dbo].[npc_sp_com_tc_user_preference]    Script Date: 12/14/2017 7:18:48 PM ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[npc_sp_com_tc_user_preference]') AND type in (N'P', N'PC'))
BEGIN
EXEC dbo.sp_executesql @statement = N'

CREATE proc [dbo].[npc_sp_com_tc_user_preference]
@Mode int,
@preferenceId	int =  null,
@system_userid	char(10) = null, 
@controllerName	varchar(255) = null,
@preferenceKey	varchar(255) = null,
@created_by	varchar = null,
@ApplicationId	int = null,
@preferenceValue text = null,
@PStatus       integer = null  output,
@PMsg          varchar(60) = null output 
As
Begin
set nocount on
declare @err numeric(15)
SELECT @PMsg = ''Successful'', @PStatus = 1
if(@Mode=1)
begin
	Select Top 1 * from tc_user_preference 
	where system_userid = @system_userid and preferenceKey = @preferenceKey and  controllerName = @controllerName and isnull(ApplicationId,0) = isnull(@ApplicationId,0)
End
else if (@Mode=2)
	if exists(Select 1 from tc_user_preference where system_userid = @system_userid and preferenceKey =@preferenceKey and  controllerName = @controllerName and ApplicationId =@ApplicationId)
	begin
		Update tc_user_preference
		Set preferenceValue = @preferenceValue,
			created_dt = getdate()
		where system_userid = @system_userid and preferenceKey =@preferenceKey and  controllerName = @controllerName and ApplicationId =@ApplicationId
	end
	else
	begin
		Insert Into tc_user_preference
		(system_userid,controllerName,preferenceKey,preferenceValue,created_by,created_dt,ApplicationId)
		values(@system_userid,@controllerName,@preferenceKey,@preferenceValue,@system_userid,getdate(),@ApplicationId)		 
	End
else if (@Mode=3)		
		if(@ApplicationId = -1)
		begin
			Delete tc_user_preference
			where system_userid = @system_userid and preferenceKey =''SearchDefinition''
		end
		else
		begin
			Delete tc_user_preference
			where system_userid = @system_userid and  preferenceKey =@preferenceKey and  controllerName = @controllerName and ApplicationId =@ApplicationId
		end
	select @err = @@error
	IF @err <>0 GoTo IGoDeleteError
	GoTo IGoWithoutError
End
set nocount off

IGoInstUpdError:

	raiserror(''9100'',16,1) 

	SELECT @PStatus = -1 , @PMsg = ''Insert/ Update Error''	

	return -1



IGoDeleteError:

	raiserror(''9100'',16,1) 

	SELECT @PStatus = -1 , @PMsg = ''Delete Error''	

	return -1



IGoWithoutError:

	RETURN 1


' 
END
GO
/****** Object:  Table [dbo].[tc_user_preference]    Script Date: 12/14/2017 7:18:48 PM ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
SET ANSI_PADDING ON
GO
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[tc_user_preference]') AND type in (N'U'))
BEGIN
CREATE TABLE [dbo].[tc_user_preference](
	[preferenceId] [int] IDENTITY(1,1) NOT NULL,
	[system_userid] [char](10) NULL,
	[controllerName] [nvarchar](50) NULL,
	[preferenceKey] [nvarchar](50) NULL,
	[preferenceValue] [text] NULL,
	[created_by] [varchar](10) NULL,
	[created_dt] [datetime] NULL,
	[ApplicationId] [int] NULL,
 CONSTRAINT [PK_tc_user_preferences] PRIMARY KEY CLUSTERED 
(
	[preferenceId] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON) ON [PRIMARY]
) ON [PRIMARY] TEXTIMAGE_ON [PRIMARY]
END
GO
SET ANSI_PADDING OFF
GO
IF NOT EXISTS (SELECT * FROM sys.foreign_keys WHERE object_id = OBJECT_ID(N'[dbo].[FK__tc_user_p__syste__20F32465]') AND parent_object_id = OBJECT_ID(N'[dbo].[tc_user_preference]'))
ALTER TABLE [dbo].[tc_user_preference]  WITH CHECK ADD  CONSTRAINT [FK__tc_user_p__syste__20F32465] FOREIGN KEY([system_userid])
REFERENCES [dbo].[tc_system_user] ([system_userid])
GO
IF  EXISTS (SELECT * FROM sys.foreign_keys WHERE object_id = OBJECT_ID(N'[dbo].[FK__tc_user_p__syste__20F32465]') AND parent_object_id = OBJECT_ID(N'[dbo].[tc_user_preference]'))
ALTER TABLE [dbo].[tc_user_preference] CHECK CONSTRAINT [FK__tc_user_p__syste__20F32465]
GO
IF NOT EXISTS (SELECT * FROM sys.foreign_keys WHERE object_id = OBJECT_ID(N'[dbo].[FK__tc_user_p__syste__21E7489E]') AND parent_object_id = OBJECT_ID(N'[dbo].[tc_user_preference]'))
ALTER TABLE [dbo].[tc_user_preference]  WITH CHECK ADD  CONSTRAINT [FK__tc_user_p__syste__21E7489E] FOREIGN KEY([system_userid])
REFERENCES [dbo].[tc_system_user] ([system_userid])
GO
IF  EXISTS (SELECT * FROM sys.foreign_keys WHERE object_id = OBJECT_ID(N'[dbo].[FK__tc_user_p__syste__21E7489E]') AND parent_object_id = OBJECT_ID(N'[dbo].[tc_user_preference]'))
ALTER TABLE [dbo].[tc_user_preference] CHECK CONSTRAINT [FK__tc_user_p__syste__21E7489E]
GO

GRANT REFERENCES, SELECT, INSERT, UPDATE, DELETE ON [dbo].[tc_user_preference] TO [parisUser]

GRANT REFERENCES ON [dbo].[tc_user_preference] TO [ParisAdmin] AS [dbo]

GRANT SELECT ON [dbo].[tc_user_preference] TO [public] AS [dbo]

GRANT EXECUTE ON [dbo].[npc_sp_com_tc_user_preference] TO [ParisAdmin] AS [dbo]
GO

GRANT EXECUTE ON [dbo].[npc_sp_com_tc_user_preference] TO [parisProcExec] AS [dbo]
GO

GRANT EXECUTE ON [dbo].[npc_sp_com_tc_user_preference] TO [parisUser] AS [dbo]
GO

GRANT EXECUTE ON [dbo].[npc_sp_com_tc_user_preference] TO [ParisReporter] AS [dbo]
GO