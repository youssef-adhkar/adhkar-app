.class Lapp/youssef/adhkar/Bridge$25;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->makeAyahVideoMulti(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;III)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;

.field final synthetic val$audiosJson:Ljava/lang/String;

.field final synthetic val$minMs:I

.field final synthetic val$name:Ljava/lang/String;

.field final synthetic val$outH:I

.field final synthetic val$outW:I

.field final synthetic val$pngsJson:Ljava/lang/String;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;III)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1222
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$25;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$25;->val$name:Ljava/lang/String;

    iput-object p3, p0, Lapp/youssef/adhkar/Bridge$25;->val$pngsJson:Ljava/lang/String;

    iput-object p4, p0, Lapp/youssef/adhkar/Bridge$25;->val$audiosJson:Ljava/lang/String;

    iput p5, p0, Lapp/youssef/adhkar/Bridge$25;->val$outW:I

    iput p6, p0, Lapp/youssef/adhkar/Bridge$25;->val$outH:I

    iput p7, p0, Lapp/youssef/adhkar/Bridge$25;->val$minMs:I

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 27

    move-object/from16 v1, p0

    .line 1223
    iget-object v0, v1, Lapp/youssef/adhkar/Bridge$25;->val$name:Ljava/lang/String;

    if-eqz v0, :cond_1

    invoke-virtual {v0}, Ljava/lang/String;->length()I

    move-result v0

    if-nez v0, :cond_0

    goto :goto_0

    :cond_0
    iget-object v0, v1, Lapp/youssef/adhkar/Bridge$25;->val$name:Ljava/lang/String;

    goto :goto_1

    :cond_1
    :goto_0
    const-string v0, "ayahvideo"

    :goto_1
    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$smsafeId(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    .line 1224
    new-instance v0, Ljava/io/File;

    iget-object v3, v1, Lapp/youssef/adhkar/Bridge$25;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v3}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v3

    invoke-virtual {v3}, Landroid/app/Activity;->getCacheDir()Ljava/io/File;

    move-result-object v3

    const-string v4, "share"

    invoke-direct {v0, v3, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1225
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    move-result v3

    if-nez v3, :cond_2

    invoke-virtual {v0}, Ljava/io/File;->mkdirs()Z

    .line 1226
    :cond_2
    new-instance v3, Ljava/io/File;

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v5, ".mp4"

    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v4

    invoke-direct {v3, v0, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1229
    :try_start_0
    new-instance v4, Lorg/json/JSONArray;

    iget-object v5, v1, Lapp/youssef/adhkar/Bridge$25;->val$pngsJson:Ljava/lang/String;

    invoke-direct {v4, v5}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    .line 1230
    new-instance v5, Lorg/json/JSONArray;

    iget-object v6, v1, Lapp/youssef/adhkar/Bridge$25;->val$audiosJson:Ljava/lang/String;

    invoke-direct {v5, v6}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    .line 1231
    invoke-virtual {v4}, Lorg/json/JSONArray;->length()I

    move-result v6

    invoke-virtual {v5}, Lorg/json/JSONArray;->length()I

    move-result v7

    invoke-static {v6, v7}, Ljava/lang/Math;->min(II)I

    move-result v6

    const/4 v7, 0x1

    if-lt v6, v7, :cond_12

    .line 1233
    iget v8, v1, Lapp/youssef/adhkar/Bridge$25;->val$outW:I

    if-lez v8, :cond_3

    goto :goto_2

    :cond_3
    const/16 v8, 0x438

    :goto_2
    and-int/lit8 v8, v8, -0x2

    .line 1234
    iget v9, v1, Lapp/youssef/adhkar/Bridge$25;->val$outH:I

    if-lez v9, :cond_4

    goto :goto_3

    :cond_4
    const/16 v9, 0x780

    :goto_3
    and-int/lit8 v15, v9, -0x2

    .line 1235
    new-instance v14, Ljava/util/ArrayList;

    invoke-direct {v14}, Ljava/util/ArrayList;-><init>()V

    .line 1236
    new-instance v13, Ljava/util/ArrayList;

    invoke-direct {v13}, Ljava/util/ArrayList;-><init>()V

    .line 1237
    new-instance v12, Ljava/util/ArrayList;

    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    const/4 v11, 0x0

    move v10, v11

    :goto_4
    if-ge v10, v6, :cond_10

    .line 1239
    invoke-virtual {v4, v10}, Lorg/json/JSONArray;->getString(I)Ljava/lang/String;

    move-result-object v9

    const/16 v7, 0x2c

    .line 1240
    invoke-virtual {v9, v7}, Ljava/lang/String;->indexOf(I)I

    move-result v7

    if-ltz v7, :cond_5

    add-int/lit8 v7, v7, 0x1

    .line 1241
    invoke-virtual {v9, v7}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object v9

    .line 1242
    :cond_5
    invoke-static {v9, v11}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    move-result-object v7

    .line 1243
    array-length v9, v7

    invoke-static {v7, v11, v9}, Landroid/graphics/BitmapFactory;->decodeByteArray([BII)Landroid/graphics/Bitmap;

    move-result-object v7

    if-eqz v7, :cond_f

    .line 1245
    sget-object v9, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    invoke-static {v8, v15, v9}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    move-result-object v9

    .line 1246
    new-instance v11, Landroid/graphics/Canvas;

    invoke-direct {v11, v9}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    move-object/from16 v17, v4

    const v4, -0x90f1d

    .line 1247
    invoke-virtual {v11, v4}, Landroid/graphics/Canvas;->drawColor(I)V

    int-to-float v4, v8

    move/from16 v18, v6

    .line 1248
    invoke-virtual {v7}, Landroid/graphics/Bitmap;->getWidth()I

    move-result v6

    int-to-float v6, v6

    div-float/2addr v4, v6

    int-to-float v6, v15

    move/from16 v19, v10

    invoke-virtual {v7}, Landroid/graphics/Bitmap;->getHeight()I

    move-result v10

    int-to-float v10, v10

    div-float/2addr v6, v10

    invoke-static {v4, v6}, Ljava/lang/Math;->min(FF)F

    move-result v4

    .line 1249
    invoke-virtual {v7}, Landroid/graphics/Bitmap;->getWidth()I

    move-result v6

    int-to-float v6, v6

    mul-float/2addr v6, v4

    invoke-static {v6}, Ljava/lang/Math;->round(F)I

    move-result v6

    invoke-virtual {v7}, Landroid/graphics/Bitmap;->getHeight()I

    move-result v10

    int-to-float v10, v10

    mul-float/2addr v10, v4

    invoke-static {v10}, Ljava/lang/Math;->round(F)I

    move-result v4

    .line 1250
    new-instance v10, Landroid/graphics/Rect;

    sub-int v20, v8, v6

    move-object/from16 v21, v12

    div-int/lit8 v12, v20, 0x2

    sub-int v22, v15, v4

    move-object/from16 v23, v13

    div-int/lit8 v13, v22, 0x2

    div-int/lit8 v20, v20, 0x2

    add-int v6, v20, v6

    div-int/lit8 v22, v22, 0x2

    add-int v4, v22, v4

    invoke-direct {v10, v12, v13, v6, v4}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 1251
    new-instance v4, Landroid/graphics/Paint;

    invoke-direct {v4}, Landroid/graphics/Paint;-><init>()V

    const/4 v6, 0x1

    .line 1252
    invoke-virtual {v4, v6}, Landroid/graphics/Paint;->setFilterBitmap(Z)V

    const/4 v12, 0x0

    .line 1253
    invoke-virtual {v11, v7, v12, v10, v4}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;Landroid/graphics/Rect;Landroid/graphics/Rect;Landroid/graphics/Paint;)V

    mul-int v4, v8, v15

    .line 1254
    new-array v4, v4, [I

    const/4 v11, 0x0

    const/4 v13, 0x0

    const/4 v7, 0x0

    move/from16 v12, v19

    move-object v10, v4

    const/4 v6, 0x0

    move v6, v12

    move-object/from16 v24, v21

    move v12, v8

    move-object/from16 v25, v23

    move-object/from16 v26, v14

    move v14, v7

    move/from16 v19, v15

    move v15, v8

    move/from16 v16, v19

    .line 1255
    invoke-virtual/range {v9 .. v16}, Landroid/graphics/Bitmap;->getPixels([IIIIIII)V

    move-object/from16 v7, v26

    .line 1256
    invoke-virtual {v7, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1258
    new-instance v4, Ljava/io/File;

    new-instance v9, Ljava/lang/StringBuilder;

    invoke-direct {v9}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v10, "_"

    invoke-virtual {v9, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    const-string v10, ".mp3"

    invoke-virtual {v9, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v9

    invoke-direct {v4, v0, v9}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1259
    invoke-virtual {v5, v6}, Lorg/json/JSONArray;->getString(I)Ljava/lang/String;

    move-result-object v9

    .line 1260
    invoke-virtual {v4}, Ljava/io/File;->exists()Z

    move-result v10

    if-eqz v10, :cond_7

    invoke-virtual {v4}, Ljava/io/File;->length()J

    move-result-wide v10

    const-wide/16 v12, 0x7d0

    cmp-long v10, v10, v12

    if-gez v10, :cond_6

    goto :goto_5

    :cond_6
    const/4 v13, 0x0

    goto :goto_7

    .line 1261
    :cond_7
    :goto_5
    new-instance v10, Ljava/net/URL;

    invoke-direct {v10, v9}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    invoke-virtual {v10}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    move-result-object v9

    check-cast v9, Ljava/net/HttpURLConnection;

    const/16 v10, 0x3a98

    .line 1262
    invoke-virtual {v9, v10}, Ljava/net/HttpURLConnection;->setConnectTimeout(I)V

    const/16 v10, 0x61a8

    invoke-virtual {v9, v10}, Ljava/net/HttpURLConnection;->setReadTimeout(I)V

    .line 1263
    invoke-virtual {v9}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v10

    const/16 v11, 0xc8

    if-ne v10, v11, :cond_e

    .line 1264
    invoke-virtual {v9}, Ljava/net/HttpURLConnection;->getInputStream()Ljava/io/InputStream;

    move-result-object v9

    .line 1265
    new-instance v10, Ljava/io/FileOutputStream;

    invoke-direct {v10, v4}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    const v11, 0x8000

    new-array v11, v11, [B

    .line 1267
    :goto_6
    invoke-virtual {v9, v11}, Ljava/io/InputStream;->read([B)I

    move-result v12

    if-lez v12, :cond_8

    const/4 v13, 0x0

    invoke-virtual {v10, v11, v13, v12}, Ljava/io/FileOutputStream;->write([BII)V

    goto :goto_6

    :cond_8
    const/4 v13, 0x0

    .line 1268
    invoke-virtual {v10}, Ljava/io/FileOutputStream;->close()V

    invoke-virtual {v9}, Ljava/io/InputStream;->close()V

    .line 1271
    :goto_7
    new-instance v9, Landroid/media/MediaMetadataRetriever;

    invoke-direct {v9}, Landroid/media/MediaMetadataRetriever;-><init>()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_2

    const-wide/16 v10, 0x0

    .line 1273
    :try_start_1
    invoke-virtual {v4}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object v12

    invoke-virtual {v9, v12}, Landroid/media/MediaMetadataRetriever;->setDataSource(Ljava/lang/String;)V

    const/16 v12, 0x9

    .line 1274
    invoke-virtual {v9, v12}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    move-result-object v12

    if-eqz v12, :cond_9

    .line 1275
    invoke-static {v12}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v14
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    goto :goto_8

    :catch_0
    :cond_9
    move-wide v14, v10

    .line 1277
    :goto_8
    :try_start_2
    invoke-virtual {v9}, Landroid/media/MediaMetadataRetriever;->release()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    :catch_1
    cmp-long v9, v14, v10

    if-gtz v9, :cond_a

    const-wide/16 v14, 0xfa0

    :cond_a
    const-wide/32 v9, 0xea60

    cmp-long v11, v14, v9

    if-lez v11, :cond_b

    move-wide v14, v9

    .line 1280
    :cond_b
    :try_start_3
    iget v9, v1, Lapp/youssef/adhkar/Bridge$25;->val$minMs:I

    int-to-long v10, v9

    cmp-long v10, v10, v14

    if-lez v10, :cond_c

    int-to-long v14, v9

    :cond_c
    const-wide/32 v9, 0x15f90

    cmp-long v11, v14, v9

    if-lez v11, :cond_d

    move-wide v14, v9

    :cond_d
    move-object/from16 v9, v25

    .line 1282
    invoke-virtual {v9, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    invoke-static {v14, v15}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    move-result-object v4

    move-object/from16 v10, v24

    invoke-virtual {v10, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    add-int/lit8 v4, v6, 0x1

    move-object v14, v7

    move-object v12, v10

    move v11, v13

    move/from16 v6, v18

    move/from16 v15, v19

    const/4 v7, 0x1

    move v10, v4

    move-object v13, v9

    move-object/from16 v4, v17

    goto/16 :goto_4

    .line 1263
    :cond_e
    new-instance v0, Ljava/lang/Exception;

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    const-string v4, "http"

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-direct {v0, v3}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    :cond_f
    move v6, v10

    .line 1244
    new-instance v0, Ljava/lang/Exception;

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    const-string v4, "png"

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-direct {v0, v3}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    :cond_10
    move-object v10, v12

    move-object v9, v13

    move-object v7, v14

    move/from16 v19, v15

    const/4 v12, 0x0

    .line 1284
    iget-object v4, v1, Lapp/youssef/adhkar/Bridge$25;->this$0:Lapp/youssef/adhkar/Bridge;

    move-object v5, v7

    move-object v6, v9

    move-object v7, v10

    move-object v0, v12

    move/from16 v9, v19

    move-object v10, v3

    invoke-static/range {v4 .. v10}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mbuildSegments(Lapp/youssef/adhkar/Bridge;Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;IILjava/io/File;)V

    .line 1285
    invoke-virtual {v3}, Ljava/io/File;->exists()Z

    move-result v4

    if-eqz v4, :cond_11

    invoke-virtual {v3}, Ljava/io/File;->length()J

    move-result-wide v3

    const-wide/16 v5, 0x1388

    cmp-long v3, v3, v5

    if-ltz v3, :cond_11

    :goto_9
    move-object v9, v0

    goto :goto_a

    :cond_11
    new-instance v0, Ljava/lang/Exception;

    const-string v3, "mux"

    invoke-direct {v0, v3}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0

    .line 1232
    :cond_12
    new-instance v0, Ljava/lang/Exception;

    const-string v3, "noseg"

    invoke-direct {v0, v3}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    throw v0
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_2

    :catch_2
    move-exception v0

    .line 1286
    invoke-virtual {v0}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object v3

    if-nez v3, :cond_13

    const-string v0, "fail"

    goto :goto_9

    :cond_13
    invoke-virtual {v0}, Ljava/lang/Exception;->getMessage()Ljava/lang/String;

    move-result-object v0

    goto :goto_9

    .line 1288
    :goto_a
    iget-object v0, v1, Lapp/youssef/adhkar/Bridge$25;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$fgetact(Lapp/youssef/adhkar/Bridge;)Landroid/app/Activity;

    move-result-object v0

    new-instance v3, Lapp/youssef/adhkar/Bridge$25$1;

    invoke-direct {v3, v1, v9, v2}, Lapp/youssef/adhkar/Bridge$25$1;-><init>(Lapp/youssef/adhkar/Bridge$25;Ljava/lang/String;Ljava/lang/String;)V

    invoke-virtual {v0, v3}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method
