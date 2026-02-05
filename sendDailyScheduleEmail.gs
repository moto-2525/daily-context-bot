function sendDailyScheduleEmail() {
  const today = new Date();
  //日付オブジェクトはデフォルトで返すと読みづらいので、形式を整えて読みやすくする
  const todayString = Utilities.formatDate(today,Session.getScriptTimeZone(), "yyyy/MM/dd");
  const calendarEvents = CalendarApp.getDefaultCalendar().getEventsForDay(today);  

  let calendarEventsList = "";
  for (let i = 0; i < calendarEvents.length; i++) {
    const event = calendarEvents[i];
    const startTime = Utilities.formatDate(event.getStartTime(), Session.getScriptTimeZone(), "HH:mm");
    const endTime = Utilities.formatDate(event.getEndTime(), Session.getScriptTimeZone(), "HH:mm");

    calendarEventsList += startTime + " - " + endTime + " : " + event.getTitle() + "\n";
  }
  //カレンダーイベントリストをログに記録
  Logger.log(calendarEventsList);

  const tasks = Tasks.Tasks.list("@default", {
    showCompleted: false, //未完了タスク
    showDeleted: false,   //削除していないタスク
    showHidden: false     //非表示になっていないタスク
  });

  let tasksList = "";  //これ以降のスクリプトの結果に応じてToDoリストに登録されている未完了のタスクが文字列形式で追加される
  if (tasks.items && tasks.items.length > 0) {
    for (let i = 0; i < tasks.items.length; i++) {
      tasksList += "・" + tasks.items[i].title + "\n";
    }
  } else {
    tasksList = "本日のタスクはありません。\n";
  }
  
  Logger.log(tasksList);

  const emailBody = "▪️今日の予定：\n" + calendarEventsList + "\n▪️今日のタスク：\n" + tasksList;

  GmailApp.sendEmail(Session.getActiveUser().getEmail(), "今日のスケジュール", emailBody);
  //現在のユーザーのメールアドレスを取得し、それを送信先として指定
}

