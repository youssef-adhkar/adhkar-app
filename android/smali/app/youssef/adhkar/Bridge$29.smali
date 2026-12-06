.class Lapp/youssef/adhkar/Bridge$29;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->shareAudioUrl(Ljava/lang/String;Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;

.field final synthetic val$fn:Ljava/lang/String;

.field final synthetic val$url:Ljava/lang/String;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1682
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$29;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$29;->val$fn:Ljava/lang/String;

    iput-object p3, p0, Lapp/youssef/adhkar/Bridge$29;->val$url:Ljava/lang/String;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 8

    const-string v0, ".mp3"

    const/4 v1, 0x0

    .line 1687
    :try_start_0
    new-instance v2, Ljava/io/File;

    iget-object v3, p0, Lapp/youssef/adhkar/Bridge$29;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v3}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v3

    invoke-virtual {v3}, Landroid/app/Activity;->getCacheDir()Ljava/io/File;

    move-result-object v3

    const-string v4, "share"

    invoke-direct {v2, v3, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1688
    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    move-result v3

    if-nez v3, :cond_0

    invoke-virtual {v2}, Ljava/io/File;->mkdirs()Z

    .line 1689
    :cond_0
    new-instance v3, Ljava/io/File;

    iget-object v4, p0, Lapp/youssef/adhkar/Bridge$29;->val$fn:Ljava/lang/String;

    invoke-virtual {v4, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v4

    if-eqz v4, :cond_1

    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$29;->val$fn:Ljava/lang/String;

    goto :goto_0

    :cond_1
    iget-object v4, p0, Lapp/youssef/adhkar/Bridge$29;->val$fn:Ljava/lang/String;

    new-instance v5, Ljava/lang/StringBuilder;

    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    :goto_0
    invoke-direct {v3, v2, v0}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1690
    new-instance v0, Ljava/net/URL;

    iget-object v2, p0, Lapp/youssef/adhkar/Bridge$29;->val$url:Ljava/lang/String;

    invoke-direct {v0, v2}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    move-result-object v0

    check-cast v0, Ljava/net/HttpURLConnection;

    const/16 v2, 0x4e20

    .line 1691
    invoke-virtual {v0, v2}, Ljava/net/HttpURLConnection;->setConnectTimeout(I)V

    const v2, 0x9c40

    invoke-virtual {v0, v2}, Ljava/net/HttpURLConnection;->setReadTimeout(I)V

    const/4 v2, 0x1

    .line 1692
    invoke-virtual {v0, v2}, Ljava/net/HttpURLConnection;->setInstanceFollowRedirects(Z)V

    const-string v2, "User-Agent"

    const-string v4, "Mozilla/5.0 (Android) AdhkarApp"

    .line 1693
    invoke-virtual {v0, v2, v4}, Ljava/net/HttpURLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 1694
    invoke-virtual {v0}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v2

    const/16 v4, 0xc8

    if-ne v2, v4, :cond_4

    .line 1695
    invoke-virtual {v0}, Ljava/net/HttpURLConnection;->getInputStream()Ljava/io/InputStream;

    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 1696
    :try_start_1
    new-instance v2, Ljava/io/FileOutputStream;

    invoke-direct {v2, v3}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    const/high16 v4, 0x10000

    :try_start_2
    new-array v4, v4, [B

    .line 1698
    :goto_1
    invoke-virtual {v0, v4}, Ljava/io/InputStream;->read([B)I

    move-result v5

    if-lez v5, :cond_2

    const/4 v6, 0x0

    invoke-virtual {v2, v4, v6, v5}, Ljava/io/FileOutputStream;->write([BII)V

    goto :goto_1

    .line 1699
    :cond_2
    invoke-virtual {v2}, Ljava/io/FileOutputStream;->flush()V

    invoke-virtual {v2}, Ljava/io/FileOutputStream;->close()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 1700
    :try_start_3
    invoke-virtual {v0}, Ljava/io/InputStream;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 1701
    :try_start_4
    invoke-virtual {v3}, Ljava/io/File;->length()J

    move-result-wide v4

    const-wide/16 v6, 0x4e20

    cmp-long v0, v4, v6

    if-ltz v0, :cond_3

    .line 1702
    invoke-virtual {v3}, Ljava/io/File;->getName()Ljava/lang/String;

    move-result-object v0

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    const-string v3, "content://app.youssef.adhkar.img/"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    move-result-object v0

    .line 1703
    iget-object v2, p0, Lapp/youssef/adhkar/Bridge$29;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v2}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v2

    new-instance v3, Lapp/youssef/adhkar/Bridge$29$1;

    invoke-direct {v3, p0, v0}, Lapp/youssef/adhkar/Bridge$29$1;-><init>(Lapp/youssef/adhkar/Bridge$29;Landroid/net/Uri;)V

    invoke-virtual {v2, v3}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    goto :goto_3

    .line 1701
    :cond_3
    new-instance v0, Ljava/io/IOException;

    const-string v2, "small"

    invoke-direct {v0, v2}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    throw v0

    :catchall_0
    move-object v1, v2

    goto :goto_2

    .line 1694
    :cond_4
    new-instance v0, Ljava/io/IOException;

    const-string v2, "HTTP"

    invoke-direct {v0, v2}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    throw v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    :catchall_1
    move-object v0, v1

    :catchall_2
    :goto_2
    if-eqz v1, :cond_5

    .line 1715
    :try_start_5
    invoke-virtual {v1}, Ljava/io/FileOutputStream;->close()V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    :catchall_3
    :cond_5
    if-eqz v0, :cond_6

    .line 1716
    :try_start_6
    invoke-virtual {v0}, Ljava/io/InputStream;->close()V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 1717
    :catchall_4
    :cond_6
    iget-object v0, p0, Lapp/youssef/adhkar/Bridge$29;->this$0:Lapp/youssef/adhkar/Bridge;

    const-string v1, "App.shareDone&&App.shareDone(\'fail\')"

    invoke-static {v0, v1}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mjs(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V

    :goto_3
    return-void
.end method
