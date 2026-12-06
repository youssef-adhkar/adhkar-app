.class Lapp/youssef/adhkar/Updates$2;
.super Ljava/lang/Object;
.source "Updates.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Updates;->check(Landroid/app/Activity;Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic val$a:Landroid/app/Activity;

.field final synthetic val$url:Ljava/lang/String;


# direct methods
.method constructor <init>(Ljava/lang/String;Landroid/app/Activity;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 57
    iput-object p1, p0, Lapp/youssef/adhkar/Updates$2;->val$url:Ljava/lang/String;

    iput-object p2, p0, Lapp/youssef/adhkar/Updates$2;->val$a:Landroid/app/Activity;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 10

    const/4 v0, 0x0

    .line 62
    :try_start_0
    iget-object v1, p0, Lapp/youssef/adhkar/Updates$2;->val$url:Ljava/lang/String;

    const/16 v2, 0x1770

    invoke-static {v1, v2, v2}, Lapp/youssef/adhkar/Updates;->-$$Nest$smopen(Ljava/lang/String;II)Ljava/net/HttpURLConnection;

    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 63
    :try_start_1
    invoke-virtual {v1}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v2

    const/16 v3, 0xc8

    if-ne v2, v3, :cond_2

    .line 64
    invoke-virtual {v1}, Ljava/net/HttpURLConnection;->getInputStream()Ljava/io/InputStream;

    move-result-object v2

    .line 65
    new-instance v3, Ljava/io/ByteArrayOutputStream;

    invoke-direct {v3}, Ljava/io/ByteArrayOutputStream;-><init>()V

    const/16 v4, 0x1000

    new-array v4, v4, [B

    const/4 v5, 0x0

    move v6, v5

    .line 68
    :goto_0
    invoke-virtual {v2, v4}, Ljava/io/InputStream;->read([B)I

    move-result v7

    if-lez v7, :cond_1

    add-int/2addr v6, v7

    const/high16 v8, 0x10000

    if-le v6, v8, :cond_0

    goto :goto_1

    .line 71
    :cond_0
    invoke-virtual {v3, v4, v5, v7}, Ljava/io/ByteArrayOutputStream;->write([BII)V

    goto :goto_0

    .line 73
    :cond_1
    :goto_1
    invoke-virtual {v2}, Ljava/io/InputStream;->close()V

    const-string v2, "UTF-8"

    .line 74
    invoke-virtual {v3, v2}, Ljava/io/ByteArrayOutputStream;->toString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    :cond_2
    if-eqz v1, :cond_4

    .line 78
    :goto_2
    invoke-virtual {v1}, Ljava/net/HttpURLConnection;->disconnect()V

    goto :goto_4

    :catchall_0
    move-exception v0

    goto :goto_3

    :catchall_1
    move-exception v1

    move-object v9, v1

    move-object v1, v0

    move-object v0, v9

    :goto_3
    if-eqz v1, :cond_3

    invoke-virtual {v1}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 79
    :cond_3
    throw v0

    :catch_0
    move-object v1, v0

    :catch_1
    if-eqz v1, :cond_4

    goto :goto_2

    :cond_4
    :goto_4
    if-nez v0, :cond_5

    .line 81
    iget-object v0, p0, Lapp/youssef/adhkar/Updates$2;->val$a:Landroid/app/Activity;

    const-string v1, "window.App&&App.updateCheckFailed()"

    invoke-static {v0, v1}, Lapp/youssef/adhkar/Updates;->-$$Nest$smjs(Landroid/app/Activity;Ljava/lang/String;)V

    return-void

    .line 84
    :cond_5
    invoke-virtual {v0}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object v0

    .line 85
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    move-result v1

    if-nez v1, :cond_6

    return-void

    .line 86
    :cond_6
    iget-object v1, p0, Lapp/youssef/adhkar/Updates$2;->val$a:Landroid/app/Activity;

    invoke-static {v0}, Lorg/json/JSONObject;->quote(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    new-instance v2, Ljava/lang/StringBuilder;

    const-string v3, "window.App&&App.updatePayload("

    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v0, ")"

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v1, v0}, Lapp/youssef/adhkar/Updates;->-$$Nest$smjs(Landroid/app/Activity;Ljava/lang/String;)V

    return-void
.end method
