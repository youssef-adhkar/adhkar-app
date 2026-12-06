.class Lapp/youssef/adhkar/Updates$3;
.super Ljava/lang/Object;
.source "Updates.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Updates;->download(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic val$a:Landroid/app/Activity;

.field final synthetic val$sha:Ljava/lang/String;

.field final synthetic val$url:Ljava/lang/String;


# direct methods
.method constructor <init>(Landroid/app/Activity;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 94
    iput-object p1, p0, Lapp/youssef/adhkar/Updates$3;->val$a:Landroid/app/Activity;

    iput-object p2, p0, Lapp/youssef/adhkar/Updates$3;->val$url:Ljava/lang/String;

    iput-object p3, p0, Lapp/youssef/adhkar/Updates$3;->val$sha:Ljava/lang/String;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 19

    move-object/from16 v1, p0

    const-string v0, ")"

    .line 97
    new-instance v2, Ljava/io/File;

    iget-object v3, v1, Lapp/youssef/adhkar/Updates$3;->val$a:Landroid/app/Activity;

    invoke-static {v3}, Lapp/youssef/adhkar/Updates;->dir(Landroid/app/Activity;)Ljava/io/File;

    move-result-object v3

    const-string v4, "update.tmp"

    invoke-direct {v2, v3, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 98
    new-instance v3, Ljava/io/File;

    iget-object v4, v1, Lapp/youssef/adhkar/Updates$3;->val$a:Landroid/app/Activity;

    invoke-static {v4}, Lapp/youssef/adhkar/Updates;->dir(Landroid/app/Activity;)Ljava/io/File;

    move-result-object v4

    const-string v5, "update.apk"

    invoke-direct {v3, v4, v5}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    const/4 v4, 0x0

    const/4 v5, 0x0

    .line 101
    :try_start_0
    iget-object v6, v1, Lapp/youssef/adhkar/Updates$3;->val$url:Ljava/lang/String;

    const/16 v7, 0x2ee0

    const/16 v8, 0x61a8

    invoke-static {v6, v7, v8}, Lapp/youssef/adhkar/Updates;->-$$Nest$smopen(Ljava/lang/String;II)Ljava/net/HttpURLConnection;

    move-result-object v4

    .line 102
    invoke-virtual {v4}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v6

    const/16 v7, 0xc8

    if-ne v6, v7, :cond_8

    .line 103
    invoke-virtual {v4}, Ljava/net/HttpURLConnection;->getContentLength()I

    move-result v6

    .line 104
    invoke-virtual {v4}, Ljava/net/HttpURLConnection;->getInputStream()Ljava/io/InputStream;

    move-result-object v7

    .line 105
    new-instance v8, Ljava/io/FileOutputStream;

    invoke-direct {v8, v2}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    const-string v9, "SHA-256"

    .line 106
    invoke-static {v9}, Ljava/security/MessageDigest;->getInstance(Ljava/lang/String;)Ljava/security/MessageDigest;

    move-result-object v9

    const/high16 v10, 0x10000

    new-array v10, v10, [B

    const-wide/16 v11, 0x0

    const-wide/16 v13, -0x1

    .line 110
    :goto_0
    invoke-virtual {v7, v10}, Ljava/io/InputStream;->read([B)I

    move-result v15

    if-lez v15, :cond_2

    .line 111
    invoke-virtual {v8, v10, v5, v15}, Ljava/io/FileOutputStream;->write([BII)V

    .line 112
    invoke-virtual {v9, v10, v5, v15}, Ljava/security/MessageDigest;->update([BII)V

    move/from16 v16, v6

    int-to-long v5, v15

    add-long/2addr v11, v5

    sub-long v5, v11, v13

    const-wide/32 v17, 0x40000

    cmp-long v5, v5, v17

    if-lez v5, :cond_1

    if-lez v16, :cond_0

    const-wide/16 v5, 0x64

    mul-long/2addr v5, v11

    move/from16 v15, v16

    int-to-long v13, v15

    .line 116
    div-long/2addr v5, v13

    long-to-int v5, v5

    goto :goto_1

    :cond_0
    move/from16 v15, v16

    const/4 v5, -0x1

    .line 117
    :goto_1
    iget-object v6, v1, Lapp/youssef/adhkar/Updates$3;->val$a:Landroid/app/Activity;

    new-instance v13, Ljava/lang/StringBuilder;

    invoke-direct {v13}, Ljava/lang/StringBuilder;-><init>()V

    const-string v14, "window.App&&App.updateProgress("

    invoke-virtual {v13, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v13, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v5

    invoke-static {v6, v5}, Lapp/youssef/adhkar/Updates;->-$$Nest$smjs(Landroid/app/Activity;Ljava/lang/String;)V

    move-wide v13, v11

    move v6, v15

    goto :goto_2

    :cond_1
    move/from16 v6, v16

    :goto_2
    const/4 v5, 0x0

    goto :goto_0

    .line 120
    :cond_2
    invoke-virtual {v8}, Ljava/io/FileOutputStream;->close()V

    .line 121
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V

    .line 122
    invoke-virtual {v9}, Ljava/security/MessageDigest;->digest()[B

    move-result-object v5

    invoke-static {v5}, Lapp/youssef/adhkar/Updates;->-$$Nest$smhex([B)Ljava/lang/String;

    move-result-object v5

    .line 123
    iget-object v6, v1, Lapp/youssef/adhkar/Updates$3;->val$sha:Ljava/lang/String;

    if-eqz v6, :cond_4

    invoke-virtual {v6}, Ljava/lang/String;->length()I

    move-result v6

    const/16 v7, 0x40

    if-ne v6, v7, :cond_4

    iget-object v6, v1, Lapp/youssef/adhkar/Updates$3;->val$sha:Ljava/lang/String;

    invoke-virtual {v6, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    move-result v5

    if-nez v5, :cond_4

    .line 124
    invoke-virtual {v2}, Ljava/io/File;->delete()Z

    .line 125
    iget-object v3, v1, Lapp/youssef/adhkar/Updates$3;->val$a:Landroid/app/Activity;

    const-string v5, "window.App&&App.updateDone(-2)"

    invoke-static {v3, v5}, Lapp/youssef/adhkar/Updates;->-$$Nest$smjs(Landroid/app/Activity;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    if-eqz v4, :cond_3

    .line 134
    invoke-virtual {v4}, Ljava/net/HttpURLConnection;->disconnect()V

    :cond_3
    return-void

    .line 128
    :cond_4
    :try_start_1
    invoke-virtual {v3}, Ljava/io/File;->exists()Z

    move-result v5

    if-eqz v5, :cond_5

    invoke-virtual {v3}, Ljava/io/File;->delete()Z

    .line 129
    :cond_5
    invoke-virtual {v2, v3}, Ljava/io/File;->renameTo(Ljava/io/File;)Z

    move-result v3
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    if-eqz v3, :cond_7

    if-eqz v4, :cond_6

    .line 134
    invoke-virtual {v4}, Ljava/net/HttpURLConnection;->disconnect()V

    :cond_6
    const/4 v5, 0x1

    goto :goto_5

    .line 129
    :cond_7
    :try_start_2
    new-instance v3, Ljava/lang/Exception;

    const-string v5, "rename"

    invoke-direct {v3, v5}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v3

    .line 102
    :cond_8
    new-instance v3, Ljava/lang/Exception;

    const-string v5, "http"

    invoke-direct {v3, v5}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v3
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    :catchall_0
    move-exception v0

    goto :goto_3

    .line 132
    :catch_0
    :try_start_3
    invoke-virtual {v2}, Ljava/io/File;->delete()Z
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    goto :goto_4

    :goto_3
    if-eqz v4, :cond_9

    .line 134
    invoke-virtual {v4}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 135
    :cond_9
    throw v0

    :catch_1
    :goto_4
    if-eqz v4, :cond_a

    .line 134
    invoke-virtual {v4}, Ljava/net/HttpURLConnection;->disconnect()V

    :cond_a
    const/4 v5, 0x0

    .line 136
    :goto_5
    iget-object v2, v1, Lapp/youssef/adhkar/Updates$3;->val$a:Landroid/app/Activity;

    if-eqz v5, :cond_b

    const-string v3, "1"

    goto :goto_6

    :cond_b
    const-string v3, "0"

    :goto_6
    new-instance v4, Ljava/lang/StringBuilder;

    const-string v5, "window.App&&App.updateDone("

    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v2, v0}, Lapp/youssef/adhkar/Updates;->-$$Nest$smjs(Landroid/app/Activity;Ljava/lang/String;)V

    return-void
.end method
