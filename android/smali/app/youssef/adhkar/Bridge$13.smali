.class Lapp/youssef/adhkar/Bridge$13;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->testNotification()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;)V
    .locals 0

    .line 625
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$13;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 5

    .line 627
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$13;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v0

    const-string v1, "\u062a\u062c\u0631\u0628\u0629 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062a"

    const-string v2, "\u062a\u0645\u0627\u0645 \u064a\u0627 \u064a\u0648\u0633\u0641\u060c \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062a \u0634\u063a\u0627\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u062a\u0637\u0628\u064a\u0642."

    const/16 v3, 0x309

    const-string v4, "reminders"

    invoke-static {v0, v3, v4, v1, v2}, Lapp/youssef/adhkar/Notifications;->post(Landroid/content/Context;ILjava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    return-void
.end method
