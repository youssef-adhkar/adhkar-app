.class Lapp/youssef/adhkar/Bridge$24;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->makeAyahVideo(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;

.field final synthetic val$audioUrl:Ljava/lang/String;

.field final synthetic val$name:Ljava/lang/String;

.field final synthetic val$pngDataUrl:Ljava/lang/String;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 960
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$24;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$24;->val$name:Ljava/lang/String;

    iput-object p3, p0, Lapp/youssef/adhkar/Bridge$24;->val$pngDataUrl:Ljava/lang/String;

    iput-object p4, p0, Lapp/youssef/adhkar/Bridge$24;->val$audioUrl:Ljava/lang/String;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 17

    move-object/from16 v1, p0

    .line 961
    iget-object v0, v1, Lapp/youssef/adhkar/Bridge$24;->val$name:Ljava/lang/String;

    if-eqz v0, :cond_1

    invoke-virtual {v0}, Ljava/lang/String;->length()I

    move-result v0

    if-nez v0, :cond_0

    goto :goto_0

    :cond_0
    iget-object v0, v1, Lapp/youssef/adhkar/Bridge$24;->val$name:Ljava/lang/String;

    goto :goto_1

    :cond_1
    :goto_0
    const-string v0, "ayah"

    :goto_1
    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$smsafeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    .line 962
    new-instance v0, Ljava/io/File;

    iget-object v3, v1, Lapp/youssef/adhkar/Bridge$24;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v3}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v3

    invoke-virtual {v3}, Landroid/app/Activity;->getCacheDir()Ljava/io/File;

    move-result-object v3

    const-string v4, "share"

    invoke-direct {v0, v3, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 963
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v3

    if-nez v3, :cond_2

    invoke-virtual {v0}, Ljava/io/File;->mkdirs()Z

    .line 964
    :cond_2
    new-instance v8, Ljava/io/File;

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v4, ".mp3"

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-direct {v8, v0, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 965
    new-instance v3, Ljava/io/File;

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v5, ".mp4"

    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v4

    invoke-direct {v3, v0, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 968
    :try_start_0
    iget-object v0, v1, Lapp/youssef/adhkar/Bridge$24;->val$pngDataUrl:Ljava/lang/String;

    if-nez v0, :cond_3

    const-string v0, ""

    :cond_3
    const/16 v4, 0x2c

    .line 969
    invoke-virtual {v0, v4}, Ljava/lang/String;->indexOf(I)I

    move-result v4

    const/4 v5, 0x1

    if-ltz v4, :cond_4

    add-int/2addr v4, v5

    .line 970
    invoke-virtual {v0, v4}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object v0

    :cond_4
    const/4 v4, 0x0

    .line 971
    invoke-static {v0, v4}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    move-result-object v0

    .line 972
    array-length v6, v0

    invoke-static {v0, v4, v6}, Landroid/graphics/BitmapFactory;->decodeByteArray([BII)Landroid/graphics/Bitmap;

    move-result-object v0

    if-eqz v0, :cond_f

    .line 974
    invoke-virtual {v0}, Landroid/graphics/Bitmap;->getWidth()I

    move-result v6

    and-int/lit8 v6, v6, -0x2

    invoke-virtual {v0}, Landroid/graphics/Bitmap;->getHeight()I

    move-result v7

    and-int/lit8 v7, v7, -0x2

    const/16 v9, 0x10

    if-lt v6, v9, :cond_e

    if-lt v7, v9, :cond_e

    .line 976
    invoke-virtual {v0}, Landroid/graphics/Bitmap;->getWidth()I

    move-result v9

    if-ne v9, v6, :cond_5

    invoke-virtual {v0}, Landroid/graphics/Bitmap;->getHeight()I

    move-result v9

    if-ne v9, v7, :cond_5

    goto :goto_2

    :cond_5
    invoke-static {v0, v6, v7, v5}, Landroid/graphics/Bitmap;->createScaledBitmap(Landroid/graphics/Bitmap;IIZ)Landroid/graphics/Bitmap;

    move-result-object v0

    :goto_2
    move-object v9, v0

    mul-int v0, v6, v7

    .line 977
    new-array v5, v0, [I

    const/4 v11, 0x0

    const/4 v13, 0x0

    const/4 v14, 0x0

    move-object v10, v5

    move v12, v6

    move v15, v6

    move/from16 v16, v7

    .line 978
    invoke-virtual/range {v9 .. v16}, Landroid/graphics/Bitmap;->getPixels([IIIIIII)V

    .line 980
    invoke-virtual {v8}, Ljava/io/File;->exists()Z

    move-result v0

    if-eqz v0, :cond_6

    invoke-virtual {v8}, Ljava/io/File;->length()J

    move-result-wide v9

    const-wide/16 v11, 0x7d0

    cmp-long v0, v9, v11

    if-gez v0, :cond_8

    .line 981
    :cond_6
    new-instance v0, Ljava/net/URL;

    iget-object v9, v1, Lapp/youssef/adhkar/Bridge$24;->val$audioUrl:Ljava/lang/String;

    invoke-direct {v0, v9}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    move-result-object v0

    check-cast v0, Ljava/net/HttpURLConnection;

    const/16 v9, 0x3a98

    .line 982
    invoke-virtual {v0, v9}, Ljava/net/HttpURLConnection;->setConnectTimeout(I)V

    const/16 v9, 0x61a8

    invoke-virtual {v0, v9}, Ljava/net/HttpURLConnection;->setReadTimeout(I)V

    .line 983
    invoke-virtual {v0}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v9

    const/16 v10, 0xc8

    if-ne v9, v10, :cond_d

    .line 984
    invoke-virtual {v0}, Ljava/net/HttpURLConnection;->getInputStream()Ljava/io/InputStream;

    move-result-object v0

    .line 985
    new-instance v9, Ljava/io/FileOutputStream;

    invoke-direct {v9, v8}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    const v10, 0x8000

    new-array v10, v10, [B

    .line 987
    :goto_3
    invoke-virtual {v0, v10}, Ljava/io/InputStream;->read([B)I

    move-result v11

    if-lez v11, :cond_7

    invoke-virtual {v9, v10, v4, v11}, Ljava/io/FileOutputStream;->write([BII)V

    goto :goto_3

    .line 988
    :cond_7
    invoke-virtual {v9}, Ljava/io/FileOutputStream;->close()V

    invoke-virtual {v0}, Ljava/io/InputStream;->close()V

    .line 992
    :cond_8
    new-instance v0, Landroid/media/MediaMetadataRetriever;

    invoke-direct {v0}, Landroid/media/MediaMetadataRetriever;-><init>()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_2

    const-wide/16 v9, 0x0

    .line 994
    :try_start_1
    invoke-virtual {v8}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v4

    invoke-virtual {v0, v4}, Landroid/media/MediaMetadataRetriever;->setDataSource(Ljava/lang/String;)V

    const/16 v4, 0x9

    .line 995
    invoke-virtual {v0, v4}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    move-result-object v4

    if-eqz v4, :cond_9

    .line 996
    invoke-static {v4}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v11
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    goto :goto_4

    :catch_0
    :cond_9
    move-wide v11, v9

    .line 998
    :goto_4
    :try_start_2
    invoke-virtual {v0}, Landroid/media/MediaMetadataRetriever;->release()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    :catch_1
    cmp-long v0, v11, v9

    if-gtz v0, :cond_a

    const-wide/16 v11, 0x1f40

    :cond_a
    const-wide/32 v9, 0x15f90

    cmp-long v0, v11, v9

    if-lez v0, :cond_b

    move-wide v10, v9

    goto :goto_5

    :cond_b
    move-wide v10, v11

    .line 1002
    :goto_5
    :try_start_3
    iget-object v4, v1, Lapp/youssef/adhkar/Bridge$24;->this$0:Lapp/youssef/adhkar/Bridge;

    move-object v9, v3

    invoke-static/range {v4 .. v11}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mmuxImageAudio(Lapp/youssef/adhkar/Bridge;[IIILjava/io/File;Ljava/io/File;J)V

    .line 1003
    invoke-virtual {v3}, Ljava/io/File;->exists()Z

    move-result v0

    if-eqz v0, :cond_c

    invoke-virtual {v3}, Ljava/io/File;->length()J

    move-result-wide v3

    const-wide/16 v5, 0x1388

    cmp-long v0, v3, v5

    if-ltz v0, :cond_c

    const/4 v0, 0x0

    goto :goto_6

    :cond_c
    new-instance v0, Ljava/lang/Exception;

    const-string v3, "mux"

    invoke-direct {v0, v3}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 983
    :cond_d
    new-instance v0, Ljava/lang/Exception;

    const-string v3, "http"

    invoke-direct {v0, v3}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 975
    :cond_e
    new-instance v0, Ljava/lang/Exception;

    const-string v3, "pngsize"

    invoke-direct {v0, v3}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 973
    :cond_f
    new-instance v0, Ljava/lang/Exception;

    const-string v3, "png"

    invoke-direct {v0, v3}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_2

    :catch_2
    move-exception v0

    .line 1004
    invoke-virtual {v0}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object v3

    if-nez v3, :cond_10

    const-string v0, "fail"

    goto :goto_6

    :cond_10
    invoke-virtual {v0}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object v0

    .line 1006
    :goto_6
    iget-object v3, v1, Lapp/youssef/adhkar/Bridge$24;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v3}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v3

    new-instance v4, Lapp/youssef/adhkar/Bridge$24$1;

    invoke-direct {v4, v1, v0, v2}, Lapp/youssef/adhkar/Bridge$24$1;-><init>(Lapp/youssef/adhkar/Bridge$24;Ljava/lang/String;Ljava/lang/String;)V

    invoke-virtual {v3, v4}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method
