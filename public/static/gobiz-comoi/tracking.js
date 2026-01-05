var GobizAffiliateTracking = {
  cookieDuration: 30,
  defaultAffiliateSource: 'organic',
  affiliateSources: ['accesstrade', 'ubox', 'organic'],
  sourceParam: 'utm_source',
  mediumParam: 'utm_medium',
  campaignParam: 'utm_campaign',
  termParam: 'utm_term',
  contentParam: 'utm_content',
  sidParam: 'aff_sid',
  isReoccurring: 1,
  isLastClick: 1,
  cookieDomain: null,
  init: function (config) {
    this.cookieDuration = config.cookieDuration ? config.cookieDuration : 30
    this.defaultAffiliateSource = config.defaultAffiliateSource ? config.defaultAffiliateSource : this.defaultAffiliateSource
    this.affiliateSources = config.affiliateSources ? config.affiliateSources : this.affiliateSources
    this.sourceParam = config.sourceParam ? config.sourceParam : this.sourceParam
    this.mediumParam = config.mediumParam ? config.mediumParam : this.mediumParam
    this.campaignParam = config.campaignParam ? config.campaignParam : this.campaignParam
    this.termParam = config.termParam ? config.termParam : this.termParam
    this.contentParam = config.contentParam ? config.contentParam : this.contentParam
    this.sidParam = config.sidParam ? config.sidParam : this.sidParam
    this.isReoccurring = config.isReoccurring === 0 ? 0 : 1
    this.isLastClick = config.isLastClick === 0 ? 0 : 1
    this.cookieDomain = config.cookieDomain || null
  },
  track: function () {
    let sid = this.getParam(this.sidParam);
    let source = this.getParam(this.sourceParam);
    let medium = this.getParam(this.mediumParam);
    let campaign = this.getParam(this.campaignParam);
    let content = this.getParam(this.contentParam);
    let term = this.getParam(this.termParam);

    // if source is not found, set it as default affiliate source
    if (!source) {
      source = this.defaultAffiliateSource
    }

    if (this.isLastClick) {
      if (source === this.defaultAffiliateSource || this.affiliateSources.indexOf(source) !== -1) {
        this.setCookie('_aff_network', source, this.cookieDuration);
        if (sid) {
          this.setCookie('_aff_sid', sid, this.cookieDuration)
        }
      } else {
        if (source) {
          this.setCookie('_aff_network', '', 0);
          this.setCookie('_aff_sid', '', 0)
        }
      }
    } else {
      if (!this.getCookie('_aff_network')) {
        this.setCookie('_aff_network', source, this.cookieDuration);
        if (sid) {
          this.setCookie('_aff_sid', sid, this.cookieDuration)
        }
      }
    }

    if (medium) this.setCookie('_aff_utm_medium', medium);
    if (campaign) this.setCookie('_aff_utm_campaign', campaign);
    if (content) this.setCookie('_aff_utm_content', content);
    if (term) this.setCookie('_aff_utm_term', term);
  },
  getParam: function (param, url) {
    if (!url) {
      url = location.href
    }
    param = param.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]')
    var pattern = '[\\?&]' + param + '=([^&#]*)'
    var regex = new RegExp(pattern)
    var match = regex.exec(url)
    return match == null ? null : match[1]
  },
  setCookie: function (name, value, duration) {
    var expires = new Date()
    expires.setTime(expires.getTime() + duration * 24 * 60 * 60 * 1000)
    var cookieDomain = this.cookieDomain || window.location.hostname
    document.cookie =
        name + '=' + encodeURIComponent(value) + '; expires=' + expires.toUTCString() + '; domain=' + cookieDomain + '; path=/'
  },
  getCookie: function (name) {
    var cookieName = name + '='
    var cookies = document.cookie.split(';')
    for (var i = 0; i < cookies.length; i++) {
      var cookie = decodeURIComponent(cookies[i])
      while (cookie.charAt(0) == ' ') {
        cookie = cookie.substring(1)
      }
      if (cookie.indexOf(cookieName) == 0) {
        return cookie.substring(cookieName.length, cookie.length)
      }
    }
    return undefined
  },
}
