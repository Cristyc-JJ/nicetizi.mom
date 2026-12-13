<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>网站地图 Sitemap｜好梯子 nicetizi.mom</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; background: #F6F5F0; color: #202320; margin: 0; padding: 32px 16px; }
          .wrap { max-width: 960px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E0DDD5; border-top: 3px solid #E45138; padding: 28px; }
          h1 { margin: 0 0 8px; font-size: 1.5rem; }
          p { margin: 0 0 20px; color: #727872; font-size: 0.92rem; }
          table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
          th { text-align: left; padding: 10px 12px; background: #FAF9F5; border-bottom: 2px solid #202320; }
          td { padding: 9px 12px; border-bottom: 1px solid #E0DDD5; word-break: break-all; }
          a { color: #E45138; text-decoration: none; font-weight: 600; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>好梯子（nicetizi.mom）XML 网站地图</h1>
          <p>
            本页面为标准 XML Sitemap，供 Google、Bing 等搜索引擎抓取。
            <xsl:if test="s:sitemapindex">当前为网站地图索引（共 <xsl:value-of select="count(s:sitemapindex/s:sitemap)"/> 个子地图），请点击下方子地图查看全站页面列表。</xsl:if>
            <xsl:if test="s:urlset">共收录 <xsl:value-of select="count(s:urlset/s:url)"/> 个规范页面 URL。</xsl:if>
          </p>
          <xsl:if test="s:sitemapindex">
            <table>
              <thead><tr><th>子网站地图 URL</th><th>最近更新</th></tr></thead>
              <tbody>
                <xsl:for-each select="s:sitemapindex/s:sitemap">
                  <tr>
                    <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                    <td><xsl:value-of select="s:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
          <xsl:if test="s:urlset">
            <table>
              <thead><tr><th>页面 URL</th><th>更新频率</th><th>权重</th><th>最近更新</th></tr></thead>
              <tbody>
                <xsl:for-each select="s:urlset/s:url">
                  <tr>
                    <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                    <td><xsl:value-of select="s:changefreq"/></td>
                    <td><xsl:value-of select="s:priority"/></td>
                    <td><xsl:value-of select="s:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
