.class Lapp/youssef/adhkar/Bridge$27;
.super Ljava/lang/Object;
.source "Bridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lapp/youssef/adhkar/Bridge;->bookDownload(Ljava/lang/String;Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lapp/youssef/adhkar/Bridge;

.field final synthetic val$flag:[Z

.field final synthetic val$sid:Ljava/lang/String;

.field final synthetic val$url:Ljava/lang/String;


# direct methods
.method constructor <init>(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;Ljava/lang/String;[Z)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 1543
    iput-object p1, p0, Lapp/youssef/adhkar/Bridge$27;->this$0:Lapp/youssef/adhkar/Bridge;

    iput-object p2, p0, Lapp/youssef/adhkar/Bridge$27;->val$sid:Ljava/lang/String;

    iput-object p3, p0, Lapp/youssef/adhkar/Bridge$27;->val$url:Ljava/lang/String;

    iput-object p4, p0, Lapp/youssef/adhkar/Bridge$27;->val$flag:[Z

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 19

    move-object/from16 v1, p0

    const-string v0, "\')"

    const-string v2, "HTTP "

    const-string v3, "bytes="

    .line 1547
    new-instance v4, Ljava/io/File;

    iget-object v5, v1, Lapp/youssef/adhkar/Bridge$27;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v5}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mbookDir(Lapp/youssef/adhkar/Bridge;)Ljava/io/File;

    move-result-object v5

    iget-object v6, v1, Lapp/youssef/adhkar/Bridge$27;->val$sid:Ljava/lang/String;

    new-instance v7, Ljava/lang/StringBuilder;

    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v6, ".pdf.part"

    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v6

    invoke-direct {v4, v5, v6}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 1548
    new-instance v5, Ljava/io/File;

    iget-object v6, v1, Lapp/youssef/adhkar/Bridge$27;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v6}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mbookDir(Lapp/youssef/adhkar/Bridge;)Ljava/io/File;

    move-result-object v6

    iget-object v7, v1, Lapp/youssef/adhkar/Bridge$27;->val$sid:Ljava/lang/String;

    new-instance v8, Ljava/lang/StringBuilder;

    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v7, ".pdf"

    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v7

    invoke-direct {v5, v6, v7}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    const/4 v7, 0x0

    .line 1551
    :try_start_0
    invoke-virtual {v4}, Ljava/io/File;->exists()Z

    move-result v8
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_6

    const-wide/16 v9, 0x0

    if-eqz v8, :cond_0

    :try_start_1
    invoke-virtual {v4}, Ljava/io/File;->length()J

    move-result-wide v11
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    goto :goto_0

    :catchall_0
    move v13, v7

    :catchall_1
    const/4 v6, 0x0

    goto/16 :goto_7

    :cond_0
    move-wide v11, v9

    .line 1552
    :goto_0
    :try_start_2
    new-instance v8, Ljava/net/URL;

    iget-object v13, v1, Lapp/youssef/adhkar/Bridge$27;->val$url:Ljava/lang/String;

    invoke-direct {v8, v13}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    invoke-virtual {v8}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    move-result-object v8

    check-cast v8, Ljava/net/HttpURLConnection;

    const/16 v13, 0x61a8

    .line 1553
    invoke-virtual {v8, v13}, Ljava/net/HttpURLConnection;->setConnectTimeout(I)V

    const v13, 0xafc8

    .line 1554
    invoke-virtual {v8, v13}, Ljava/net/HttpURLConnection;->setReadTimeout(I)V

    const/4 v13, 0x1

    .line 1555
    invoke-virtual {v8, v13}, Ljava/net/HttpURLConnection;->setInstanceFollowRedirects(Z)V

    const-string v14, "User-Agent"

    const-string v15, "Mozilla/5.0 (Android) AdhkarApp"

    .line 1556
    invoke-virtual {v8, v14, v15}, Ljava/net/HttpURLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_6

    cmp-long v14, v11, v9

    if-lez v14, :cond_1

    :try_start_3
    const-string v15, "Range"

    .line 1557
    new-instance v6, Ljava/lang/StringBuilder;

    invoke-direct {v6, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v6, v11, v12}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    const-string v3, "-"

    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v8, v15, v3}, Ljava/net/HttpURLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 1558
    :cond_1
    :try_start_4
    invoke-virtual {v8}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v3
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_6

    const/16 v6, 0xc8

    const/16 v15, 0xce

    if-eq v3, v6, :cond_3

    if-ne v3, v15, :cond_2

    goto :goto_1

    .line 1559
    :cond_2
    :try_start_5
    new-instance v5, Ljava/io/IOException;

    new-instance v6, Ljava/lang/StringBuilder;

    invoke-direct {v6, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-direct {v5, v2}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    throw v5
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    :cond_3
    :goto_1
    if-ne v3, v15, :cond_4

    if-lez v14, :cond_4

    move v2, v13

    goto :goto_2

    :cond_4
    move v2, v7

    :goto_2
    if-nez v2, :cond_5

    move-wide v11, v9

    .line 1562
    :cond_5
    :try_start_6
    invoke-virtual {v8}, Ljava/net/HttpURLConnection;->getContentLength()I

    move-result v3

    int-to-long v14, v3

    cmp-long v3, v14, v9

    if-lez v3, :cond_6

    add-long/2addr v14, v11

    goto :goto_3

    :cond_6
    move-wide v14, v9

    .line 1564
    :goto_3
    invoke-virtual {v8}, Ljava/net/HttpURLConnection;->getInputStream()Ljava/io/InputStream;

    move-result-object v3
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_6

    .line 1565
    :try_start_7
    new-instance v6, Ljava/io/FileOutputStream;

    invoke-direct {v6, v4, v2}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_5

    const/high16 v2, 0x10000

    :try_start_8
    new-array v2, v2, [B

    const/4 v8, -0x2

    .line 1568
    :goto_4
    invoke-virtual {v3, v2}, Ljava/io/InputStream;->read([B)I

    move-result v13

    if-lez v13, :cond_a

    .line 1569
    iget-object v9, v1, Lapp/youssef/adhkar/Bridge$27;->val$flag:[Z

    aget-boolean v9, v9, v7

    if-nez v9, :cond_9

    .line 1570
    invoke-virtual {v6, v2, v7, v13}, Ljava/io/FileOutputStream;->write([BII)V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    int-to-long v9, v13

    add-long/2addr v11, v9

    const-wide/16 v9, 0x0

    cmp-long v13, v14, v9

    if-lez v13, :cond_7

    const-wide/16 v17, 0x64

    mul-long v17, v17, v11

    .line 1572
    :try_start_9
    div-long v9, v17, v14
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    long-to-int v9, v9

    goto :goto_5

    :catchall_2
    move-object/from16 v16, v3

    move v13, v7

    goto/16 :goto_8

    :cond_7
    const/4 v9, -0x1

    :goto_5
    if-eq v9, v8, :cond_8

    .line 1573
    :try_start_a
    iget-object v8, v1, Lapp/youssef/adhkar/Bridge$27;->this$0:Lapp/youssef/adhkar/Bridge;

    iget-object v10, v1, Lapp/youssef/adhkar/Bridge$27;->val$sid:Ljava/lang/String;

    new-instance v13, Ljava/lang/StringBuilder;

    invoke-direct {v13}, Ljava/lang/StringBuilder;-><init>()V

    const-string v7, "App.bookProg&&App.bookProg(\'"

    invoke-virtual {v13, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v13, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v7, "\',"

    invoke-virtual {v13, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v13, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    const-string v7, ")"

    invoke-virtual {v13, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v7

    invoke-static {v8, v7}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mjs(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V

    move v8, v9

    :cond_8
    const/4 v7, 0x0

    const-wide/16 v9, 0x0

    goto :goto_4

    .line 1569
    :cond_9
    new-instance v2, Ljava/io/IOException;

    const-string v5, "cancel"

    invoke-direct {v2, v5}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    throw v2

    .line 1575
    :cond_a
    invoke-virtual {v6}, Ljava/io/FileOutputStream;->flush()V

    invoke-virtual {v6}, Ljava/io/FileOutputStream;->close()V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_4

    .line 1576
    :try_start_b
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_5

    .line 1577
    :try_start_c
    invoke-virtual {v4}, Ljava/io/File;->length()J

    move-result-wide v2

    const-wide/16 v6, 0x4e20

    cmp-long v2, v2, v6

    if-ltz v2, :cond_f

    .line 1578
    iget-object v2, v1, Lapp/youssef/adhkar/Bridge$27;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v2, v4}, Lapp/youssef/adhkar/Bridge;->-$$Nest$misPdf(Lapp/youssef/adhkar/Bridge;Ljava/io/File;)Z

    move-result v2

    if-eqz v2, :cond_e

    .line 1579
    invoke-virtual {v5}, Ljava/io/File;->exists()Z

    move-result v2

    if-eqz v2, :cond_b

    invoke-virtual {v5}, Ljava/io/File;->delete()Z

    .line 1580
    :cond_b
    invoke-virtual {v4, v5}, Ljava/io/File;->renameTo(Ljava/io/File;)Z

    move-result v2

    if-eqz v2, :cond_d

    .line 1581
    iget-object v2, v1, Lapp/youssef/adhkar/Bridge$27;->this$0:Lapp/youssef/adhkar/Bridge;

    invoke-static {v2, v5}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mcountPages(Lapp/youssef/adhkar/Bridge;Ljava/io/File;)I

    move-result v2

    if-lez v2, :cond_c

    .line 1583
    iget-object v2, v1, Lapp/youssef/adhkar/Bridge$27;->this$0:Lapp/youssef/adhkar/Bridge;

    iget-object v3, v1, Lapp/youssef/adhkar/Bridge$27;->val$sid:Ljava/lang/String;

    new-instance v5, Ljava/lang/StringBuilder;

    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    const-string v6, "App.bookDone&&App.bookDone(\'"

    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-static {v2, v3}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mjs(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V

    goto/16 :goto_a

    .line 1582
    :cond_c
    invoke-virtual {v5}, Ljava/io/File;->delete()Z
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_6

    :try_start_d
    new-instance v2, Ljava/io/IOException;

    const-string v3, "no pages"

    invoke-direct {v2, v3}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    throw v2
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_3

    .line 1580
    :cond_d
    :try_start_e
    new-instance v2, Ljava/io/IOException;

    const-string v3, "rename"

    invoke-direct {v2, v3}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    throw v2
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_6

    .line 1578
    :cond_e
    :try_start_f
    new-instance v2, Ljava/io/IOException;

    const-string v3, "not pdf"

    invoke-direct {v2, v3}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    throw v2

    .line 1577
    :cond_f
    new-instance v2, Ljava/io/IOException;

    const-string v3, "small"

    invoke-direct {v2, v3}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    throw v2
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_3

    :catchall_3
    const/4 v6, 0x0

    const/4 v13, 0x1

    goto :goto_7

    :catchall_4
    move-object/from16 v16, v3

    goto :goto_6

    :catchall_5
    move-object/from16 v16, v3

    const/4 v6, 0x0

    :goto_6
    const/4 v13, 0x0

    goto :goto_8

    :catchall_6
    const/4 v6, 0x0

    const/4 v13, 0x0

    :goto_7
    const/16 v16, 0x0

    :goto_8
    if-eqz v6, :cond_10

    .line 1585
    :try_start_10
    invoke-virtual {v6}, Ljava/io/FileOutputStream;->close()V
    :try_end_10
    .catchall {:try_start_10 .. :try_end_10} :catchall_7

    :catchall_7
    :cond_10
    if-eqz v16, :cond_11

    .line 1586
    :try_start_11
    invoke-virtual/range {v16 .. v16}, Ljava/io/InputStream;->close()V
    :try_end_11
    .catchall {:try_start_11 .. :try_end_11} :catchall_8

    .line 1587
    :catchall_8
    :cond_11
    :try_start_12
    iget-object v2, v1, Lapp/youssef/adhkar/Bridge$27;->val$flag:[Z

    const/4 v3, 0x0

    aget-boolean v2, v2, v3
    :try_end_12
    .catchall {:try_start_12 .. :try_end_12} :catchall_a

    if-eqz v13, :cond_12

    .line 1588
    :try_start_13
    invoke-virtual {v4}, Ljava/io/File;->delete()Z
    :try_end_13
    .catchall {:try_start_13 .. :try_end_13} :catchall_9

    :catchall_9
    :cond_12
    if-eqz v2, :cond_13

    .line 1589
    :try_start_14
    iget-object v2, v1, Lapp/youssef/adhkar/Bridge$27;->this$0:Lapp/youssef/adhkar/Bridge;

    iget-object v3, v1, Lapp/youssef/adhkar/Bridge$27;->val$sid:Ljava/lang/String;

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    const-string v5, "App.bookCanceled&&App.bookCanceled(\'"

    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v2, v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mjs(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V

    goto :goto_a

    .line 1590
    :cond_13
    iget-object v2, v1, Lapp/youssef/adhkar/Bridge$27;->this$0:Lapp/youssef/adhkar/Bridge;

    iget-object v3, v1, Lapp/youssef/adhkar/Bridge$27;->val$sid:Ljava/lang/String;

    if-eqz v13, :cond_14

    const-string v4, "dead"

    goto :goto_9

    :cond_14
    const-string v4, "net"

    :goto_9
    new-instance v5, Ljava/lang/StringBuilder;

    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    const-string v6, "App.bookErr&&App.bookErr(\'"

    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v3, "\',\'"

    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-static {v2, v0}, Lapp/youssef/adhkar/Bridge;->-$$Nest$mjs(Lapp/youssef/adhkar/Bridge;Ljava/lang/String;)V
    :try_end_14
    .catchall {:try_start_14 .. :try_end_14} :catchall_a

    .line 1592
    :goto_a
    invoke-static {}, Lapp/youssef/adhkar/Bridge;->-$$Nest$sfgetBOOKDL()Ljava/util/Map;

    move-result-object v0

    iget-object v2, v1, Lapp/youssef/adhkar/Bridge$27;->val$sid:Ljava/lang/String;

    invoke-interface {v0, v2}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    return-void

    :catchall_a
    move-exception v0

    invoke-static {}, Lapp/youssef/adhkar/Bridge;->-$$Nest$sfgetBOOKDL()Ljava/util/Map;

    move-result-object v2

    iget-object v3, v1, Lapp/youssef/adhkar/Bridge$27;->val$sid:Ljava/lang/String;

    invoke-interface {v2, v3}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1593
    throw v0
.end method
