.class Lapp/youssef/adhkar/Bridge$6;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->dlStart(Ljava/lang/String;Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;

.field final synthetic val$name:Ljava/lang/String;

.field final synthetic val$url:Ljava/lang/String;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 171
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$6;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$6;->val$name:Ljava/lang/String;

    iput-object p3, p0, Lapp/youssef/adhkar/Bridge$6;->val$url:Ljava/lang/String;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 14

    const-string v0, "http "

    .line 172
    new-instance v1, Ljava/io/File;

    iget-object v2, p0, Lapp/youssef/adhkar/Bridge$6;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v2}, Lapp/youssef/adhkar/Bridge;->-$$Nest$maudioDir(Lapp/youssef/adhkar/Bridge;)Ljava/io/File;

    move-result-object v2

    iget-object v3, p0, Lapp/youssef/adhkar/Bridge$6;->val$name:Ljava/lang/String;

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v3, ".part"

    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-direct {v1, v2, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 174
    :try_start_0
    new-instance v2, Ljava/net/URL;

    iget-object v3, p0, Lapp/youssef/adhkar/Bridge$6;->val$url:Ljava/lang/String;

    invoke-direct {v2, v3}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    move-result-object v2

    check-cast v2, Ljava/net/HttpURLConnection;

    const/16 v3, 0x3a98

    .line 175
    invoke-virtual {v2, v3}, Ljava/net/HttpURLConnection;->setConnectTimeout(I)V

    const/16 v3, 0x4e20

    invoke-virtual {v2, v3}, Ljava/net/HttpURLConnection;->setReadTimeout(I)V

    const-string v3, "User-Agent"

    const-string v4, "AdhkarYoussef/13"

    .line 176
    invoke-virtual {v2, v3, v4}, Ljava/net/HttpURLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 177
    invoke-virtual {v2}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v3

    const/16 v4, 0xc8

    if-ne v3, v4, :cond_5

    .line 179
    invoke-virtual {v2}, Ljava/net/HttpURLConnection;->getContentLengthLong()J

    move-result-wide v3

    .line 180
    invoke-virtual {v2}, Ljava/net/HttpURLConnection;->getInputStream()Ljava/io/InputStream;

    move-result-object v0

    .line 181
    new-instance v2, Ljava/io/FileOutputStream;

    invoke-direct {v2, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    const/high16 v5, 0x10000

    new-array v5, v5, [B

    const-wide/16 v6, 0x0

    const/4 v8, -0x1

    move-wide v9, v6

    .line 183
    :cond_0
    :goto_0
    invoke-virtual {v0, v5}, Ljava/io/InputStream;->read([B)I

    move-result v11

    if-lez v11, :cond_1

    const/4 v12, 0x0

    .line 184
    invoke-virtual {v2, v5, v12, v11}, Ljava/io/FileOutputStream;->write([BII)V

    int-to-long v11, v11

    add-long/2addr v9, v11

    cmp-long v11, v3, v6

    if-lez v11, :cond_0

    const-wide/16 v11, 0x64

    mul-long/2addr v11, v9

    .line 185
    div-long/2addr v11, v3

    long-to-int v11, v11

    if-eq v11, v8, :cond_0

    invoke-static {}, Lapp/youssef/adhkar/Bridge;->-$$Nest$sfgetDL()Ljava/util/concurrent/ConcurrentHashMap;

    move-result-object v8

    iget-object v12, p0, Lapp/youssef/adhkar/Bridge$6;->val$name:Ljava/lang/String;

    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v13

    invoke-virtual {v8, v12, v13}, Ljava/util/concurrent/ConcurrentHashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    move v8, v11

    goto :goto_0

    .line 187
    :cond_1
    invoke-virtual {v2}, Ljava/io/FileOutputStream;->close()V

    invoke-virtual {v0}, Ljava/io/InputStream;->close()V

    cmp-long v0, v3, v6

    if-lez v0, :cond_3

    cmp-long v0, v9, v3

    if-ltz v0, :cond_2

    goto :goto_1

    .line 188
    :cond_2
    new-instance v0, Ljava/lang/Exception;

    const-string v2, "short"

    invoke-direct {v0, v2}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 189
    :cond_3
    :goto_1
    # v20.42: نتأكد إن اللي نزل ملف gzip فعلًا (1f 8b) قبل ما نسميه باسم الباب،
    # لأن اللي مش gzip كان بيتسمى ويبان محمّل وبعدها القراءة بتفشل.
    new-instance v0, Ljava/io/FileInputStream;
    invoke-direct {v0, v1}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    const/4 v2, 0x2
    new-array v2, v2, [B
    invoke-virtual {v0, v2}, Ljava/io/FileInputStream;->read([B)I
    move-result v3
    invoke-virtual {v0}, Ljava/io/FileInputStream;->close()V
    const/4 v4, 0x2
    if-ne v3, v4, :bad
    const/4 v3, 0x0
    aget-byte v3, v2, v3
    const/16 v4, 0x1f
    if-ne v3, v4, :bad
    const/4 v3, 0x1
    aget-byte v3, v2, v3
    const/16 v4, -0x75
    if-ne v3, v4, :bad
    goto :ok
    :bad
    goto :cond_2
    :ok
    new-instance v0, Ljava/io/File;

    iget-object v2, p0, Lapp/youssef/adhkar/Bridge$6;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v2}, Lapp/youssef/adhkar/Bridge;->-$$Nest$maudioDir(Lapp/youssef/adhkar/Bridge;)Ljava/io/File;

    move-result-object v2

    iget-object v3, p0, Lapp/youssef/adhkar/Bridge$6;->val$name:Ljava/lang/String;

    invoke-direct {v0, v2, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 190
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v2

    if-eqz v2, :cond_4

    invoke-virtual {v0}, Ljava/io/File;->delete()Z

    .line 191
    :cond_4
    invoke-virtual {v1, v0}, Ljava/io/File;->renameTo(Ljava/io/File;)Z

    goto :goto_2

    .line 178
    :cond_5
    new-instance v2, Ljava/lang/Exception;

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-direct {v2, v0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v2
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 192
    :catch_0
    :try_start_1
    invoke-virtual {v1}, Ljava/io/File;->delete()Z
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 193
    :catch_1
    :goto_2
    invoke-static {}, Lapp/youssef/adhkar/Bridge;->-$$Nest$sfgetDL()Ljava/util/concurrent/ConcurrentHashMap;

    move-result-object v0

    iget-object v1, p0, Lapp/youssef/adhkar/Bridge$6;->val$name:Ljava/lang/String;

    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    return-void
.end method
