// =======================================
// SAPO Embedded App SDK v1.0.0
// =======================================
;(function () {
    // ---------------------------------------------------------------------------------
    // Sapo Embedded App SDK - Global Resources
    //
    // This is place for all Sapo js api global resources like: functions, variables, configs,...
    // ---------------------------------------------------------------------------------
  
    window._Sapo || (window._Sapo = {})
  
    var n = function (e, n) {
      ;("undefined" != typeof console && null !== console ? console.log : void 0) &&
      (("undefined" != typeof SapoApp && null !== SapoApp ? SapoApp.debug : void 0) || n)
        ? console.log("SapoApp " + e)
        : void 0
    }
  
    var printLog = function (message, isDebug) {
      ;("undefined" != typeof console && null !== console ? console.log : void 0) &&
      (("undefined" != typeof SapoApp && null !== SapoApp ? SapoApp.debug : void 0) || isDebug)
        ? console.log("SapoApp " + message)
        : void 0
    }
  
    _Sapo.messageSlug = function (message) {
      var validChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
      message = (message || "message") + "_"
  
      for (var i = 0; i < 16; i++) {
        message += validChars.charAt(Math.floor(Math.random() * validChars.length))
      }
  
      return message
    }
  
    _Sapo.Messenger = {
      modalMessages: [],
      messageHandlers: {},
      callbackPrefix: "onetime_callback",
      reset: function () {
        this.messageHandlers = {}
        this.modalMessages = []
      },
      handlersFor: function (e) {
        return this.messageHandlers[e] || []
      },
      addHandler: function (message, callback, isAddModal) {
        this.messageHandlers[message] || (this.messageHandlers[message] = [])
  
        if (isAddModal) this.modalMessages.push(message)
  
        this.messageHandlers[message].push(callback)
      },
      invokeHandlers: function (message, data) {
        var t
  
        var i = message.substring(0, this.callbackPrefix.length) === this.callbackPrefix
        var handlers = this.handlersFor(message)
        var r = []
  
        for (var a = 0; a < handlers.length; a++) {
          handler = handlers[a]
          handler(message, data)
          r.push(i ? this.removeHandler(message, handler) : void 0)
        }
  
        return r
      },
      addOnetimeHandler: function (e) {
        var n
  
        if (e != null) {
          n = _Sapo.messageSlug(this.callbackPrefix)
          this.addHandler(n, e)
        }
  
        return n
      },
      removeHandler: function (message, n) {
        var t = this.messageHandlers[message].indexOf(n)
        this.messageHandlers[message].splice(t, 1)
  
        if (this.messageHandlers[message].length === 0) delete this.messageHandlers[message]
      },
      clearModal: function () {
        for (var i = 0; i < this.modalMessages.length; i++) {
          var modalMessage = this.modalMessages[i]
          delete this.messageHandlers[modalMessage]
        }
  
        this.modalMessages = []
      },
    }
  
    _Sapo.AppBase ||
      (_Sapo.AppBase = e =
        (function () {
          function AppBase() {}
  
          AppBase.name = "AppBase"
  
          AppBase.init = function (configs) {
            if (configs == null) configs = {}
  
            if (!this._hasCalledInit) {
              this._hasCalledInit = true
              this.reset()
              this.loadConfig(configs)
              this.checkFrame()
              this.bindEvents()
              this.postMessage("Sapo.API.initialize", {
                debug: this.debug,
                apiKey: this.apiKey,
              })
            }
          }
          AppBase.reset = function () {
            _Sapo.Messenger.reset()
            this.debug = false
            this.forceRedirect = true
            this.apiKey = ""
            this.shopOrigin = ""
            this._isReady = false
          }
          AppBase.loadConfig = function (configs) {
            this.apiKey = configs.apiKey
            this.shopOrigin = configs.shopOrigin
            this.forceRedirect = configs.hasOwnProperty("forceRedirect") ? !!configs.forceRedirect : (this.forceRedirect = !0)
            this.debug = !!configs.debug
            this.apiKey || printLog("warning: apiKey has not been set.")
            this.shopOrigin || printLog("warning: shopOrigin has not been set.")
            this.shopOrigin && !this.shopOrigin.match(/^http(s)?:\/\//) ? printLog("warning: shopOrigin should include the protocol") : void 0
          }
          AppBase.checkFrame = function () {
            if (window === window.parent) {
              var appUrl = "" + (this.shopOrigin || "http://bizwebstore.dev") + "/admin/apps/"
              this.apiKey && (appUrl = appUrl + this.apiKey + this.getWindowLocation().pathname + (this.getWindowLocation().search || ""))
  
              if (this.forceRedirect && this.shopOrigin !== "https://undefined") {
                printLog("detected that it was not loaded in an iframe and is redirecting to: " + appUrl, true)
                this.setWindowLocation(appUrl)
              } else {
                printLog("detected that it was not loaded in an iframe but redirecting is disabled! Redirect URL would be: " + appUrl, true)
              }
            }
          }
          AppBase.getWindowLocation = function () {
            return window.location
          }
          AppBase.setWindowLocation = function (location) {
            return (window.location = location)
          }
          AppBase.bindEvents = function () {
            var appBase = this
  
            _Sapo.Messenger.addHandler("Sapo.API.print", function () {
              window.focus()
              appBase.print()
            })
  
            window.addEventListener("message", this.__addEventMessageCallback.bind(this), false)
          }
          AppBase.__addEventMessageCallback = function (response) {
            var responseData
  
            if (response.origin !== this.shopOrigin)
              return printLog("client received " + response.data + " from unknown origin " + response.origin + ". Expected " + this.shopOrigin + ".")
  
            printLog("client received " + response.data + " from " + response.origin)
  
            try {
              responseData = JSON.parse(response.data)
            } catch (ex) {
              return void printLog("client received invalid JSON and cannot process the message. " + ex + " : " + response.data)
            }
  
            if (responseData.data != null) this.initWithData(responseData.data)
  
            if ("Sapo.API.Modal.close" === responseData.message) {
              _Sapo.Messenger.clearModal()
              if ("function" == typeof SapoApp.Modal.__callback) SapoApp.Modal.__callback(responseData.data.result, responseData.data.data)
            }
  
            _Sapo.Messenger.invokeHandlers(responseData.message, responseData.data)
  
            var appSubmitForm = document.querySelector('form[data-sapo-app-submit="' + responseData.message + '"]')
            if (appSubmitForm) appSubmitForm.submit()
          }
          AppBase.initWithData = function () {
            this._isReady = true
          }
          AppBase.print = function () {
            window.print()
          }
          AppBase.postMessage = function (message, data) {
            var postData = JSON.stringify({
              message: message,
              data: data,
            })
  
            printLog("client sent " + postData + " to " + this.shopOrigin)
  
            window.parent.postMessage(postData, this.shopOrigin)
  
            if (data != null) return data.callbackId
  
            return void 0
          }
          AppBase.ready = function (e) {
            var that = this
            return this._isReady
              ? void setTimeout(e, 0)
              : _Sapo.Messenger.addHandler("Sapo.API.initialize", function (t, i) {
                  return that.initWithData(i), e()
                })
          }
          AppBase.window = function () {
            return window.parent.frames["app-iframe"]
          }
          AppBase.flashNotice = function (e) {
            return this.postMessage("Sapo.API.flash.notice", {
              message: e,
            })
          }
          AppBase.flashError = function (e) {
            return this.postMessage("Sapo.API.flash.error", {
              message: e,
            })
          }
          AppBase.handlers = function () {
            return _Sapo.Messenger.messageHandlers
          }
          AppBase.uninstall = function (e) {
            var data = {
              confirm: true,
            }
  
            if (e && e.confirm !== undefined && typeof e.confirm === "boolean") {
              data.confirm = e.confirm
            }
  
            if (e && e.callback && typeof e.callback === "function") {
              var handleMsg = _Sapo.Messenger.addOnetimeHandler(function (msg, res) {
                e.callback(res)
              })
              data.callbackMessage = handleMsg
            }
  
            return this.postMessage("Sapo.API.uninstall", data)
          }
          return AppBase
        })())
  }).call(this),
    function () {
      var t = {}.hasOwnProperty
  
      var inherit = function (e, n) {
        function i() {
          this.constructor = e
        }
        for (var a in n) t.call(n, a) && (e[a] = n[a])
        return (i.prototype = n.prototype), (e.prototype = new i()), (e.__super__ = n.prototype), e
      }
  
      var e = {
        build: function (e, n, t) {
          return null == t && (t = {}), this.addCallbacks(this.addMessages(e, n, t), t)
        },
        addMessages: function (e, n, t) {
          var i, a, o, s
          if ((null == n && (n = "button"), null == t && (t = {}), Array.isArray(e))) for (o = 0, s = e.length; s > o; o++) (i = e[o]), this.addMessages(i, n, t)
          else
            null != e &&
              (e.message || (e.message = _Sapo.messageSlug("button_" + n)),
              e.href && !e.target && (e.target = "app"),
              "dropdown" === e.type &&
                (e.links = function () {
                  var n, t, i, o
                  for (i = e.links, o = [], n = 0, t = i.length; t > n; n++) (a = i[n]), o.push(this.addMessages(a, "link"))
                  return o
                }.call(this)))
          return e
        },
        addCallbacks: function (e, t) {
          var i, a, o, s
          if ((null == t && (t = {}), Array.isArray(e))) for (o = 0, s = e.length; s > o; o++) (i = e[o]), this.addCallbacks(i, t)
          return (
            null != e &&
              ("app" === e.target &&
                (e.callback = function () {
                  return _Sapo.AppBase.setWindowLocation(e.href)
                }),
              null != e.callback && _Sapo.Messenger.addHandler(e.message, e.callback, t.modal),
              t.dropdown &&
                "dropdown" === e.type &&
                (e.links = function () {
                  var n, t, i, o
                  for (i = e.links, o = [], n = 0, t = i.length; t > n; n++)
                    (a = i[n]),
                      o.push(
                        this.addCallbacks(a, {
                          modal: !1,
                        })
                      )
                  return o
                }.call(this))),
            e
          )
        },
      }
  
      window.SapoApp ||
        (window.SapoApp = (function (parent) {
          function SapoApp() {
            return t.__super__.constructor.apply(this, arguments)
          }
  
          inherit(SapoApp, parent)
  
          SapoApp.bindEvents = function () {
            var sapoApp = this
  
            _Sapo.Messenger.addHandler("Sapo.API.initialize", function () {
              return sapoApp.replaceState(sapoApp.getWindowLocation().pathname + sapoApp.getWindowLocation().search)
            })
  
            this.__super__.constructor.bindEvents.apply(this, arguments)
          }
          SapoApp.replaceState = function (location) {
            return this.postMessage("Sapo.API.replaceState", {
              location: location,
            })
          }
          SapoApp.initWithData = function (e) {
            return null != e.User && (this.User = e.User), this.__super__.constructor.initWithData.apply(this, arguments)
          }
          SapoApp.pushState = function (e) {
            return this.postMessage("Sapo.API.pushState", {
              location: e,
            })
          }
          SapoApp.redirect = function (e) {
            return this.postMessage("Sapo.API.redirect", {
              location: e,
            })
          }
          SapoApp.toggleMinimize = function (e) {
            return this.postMessage("Sapo.API.Utility.toggleMinimize", {
              option: e,
            })
          }
  
          SapoApp.Bar = {
            initialize: function (n) {
              var i, a, o, s, r, l, d, p
              for (
                n || (n = {}),
                  null != (null != (s = n.buttons) ? s.dateRangeControl : void 0) &&
                    _Sapo.Messenger.addHandler("Sapo.API.DateRangeControl", function (e, t) {
                      return n.buttons.dateRangeControl.callback(t)
                    }),
                  r = ["primary", "secondary", "tertiary"],
                  a = 0,
                  o = r.length;
                o > a;
                a++
              )
                (i = r[a]),
                  e.build(null != (l = n.buttons) ? l[i] : void 0, i, {
                    dropdown: !0,
                  })
              return (
                e.build(n.breadcrumb, "breadcrumb"),
                (null != (d = n.pagination) ? d.next : void 0) && e.build(n.pagination.next, "pagination_next"),
                (null != (p = n.pagination) ? p.previous : void 0) && e.build(n.pagination.previous, "pagination_previous"),
                SapoApp.postMessage("Sapo.API.Bar.initialize", n),
                (document.body.onclick = function () {
                  return SapoApp.postMessage("Sapo.API.Bar.closeDropdown")
                })
              )
            },
            setIcon: function (e) {
              return SapoApp.postMessage("Sapo.API.Bar.icon", {
                icon: e,
              })
            },
            setTitle: function (e) {
              return SapoApp.postMessage("Sapo.API.Bar.title", {
                title: e,
              })
            },
            setBreadcrumb: function (n) {
              var i
              return (
                (i = {
                  breadcrumb: e.build(n, "breadcrumb"),
                }),
                SapoApp.postMessage("Sapo.API.Bar.breadcrumb", i)
              )
            },
            setPagination: function (n) {
              var i, a, o
              return (
                (i = {
                  pagination: n,
                }),
                (null != (a = i.pagination) ? a.next : void 0) && e.build(i.pagination.next, "pagination_next"),
                (null != (o = i.pagination) ? o.previous : void 0) && e.build(i.pagination.previous, "pagination_previous"),
                SapoApp.postMessage("Sapo.API.Bar.pagination", i)
              )
            },
            loadingOn: function () {
              return SapoApp.postMessage("Sapo.API.Bar.loading.on")
            },
            loadingOff: function () {
              return SapoApp.postMessage("Sapo.API.Bar.loading.off")
            },
          }
  
          SapoApp.Modal = {
            __callback: void 0,
            window: function () {
              return window.parent.frames["app-modal-iframe"]
            },
            filePicker: function (e, callback) {
              SapoApp.Modal.__callback = callback
              SapoApp.postMessage("Sapo.API.Modal.filePicker", e)
            },
          }
  
          SapoApp.Menu = {
            initialize: function (n) {
              n || (n = {})
              if (n.links) {
                for (var i = 0; i < n.links.length; i++) {
                  e.build(n.links[i], "secondary", {
                    dropdown: !0,
                  })
                  if (n.links[i].links) {
                    for (var j = 0; j < n.links[i].links.length; j++) {
                      e.build(n.links[i].links[j], "secondary", {
                        dropdown: !0,
                      })
                    }
                  }
                }
              }
              return SapoApp.postMessage("Sapo.API.Menu.initialize", n)
            },
            collapse: function (n) {
              return SapoApp.postMessage("Sapo.API.Menu.collapse", n)
            },
            expand: function () {
              return SapoApp.postMessage("Sapo.API.Menu.expand")
            },
            openFeedBack: function () {
              return SapoApp.postMessage("Sapo.API.Menu.openFeedBack")
            },
            hideMenu: function () {
              return SapoApp.postMessage("Sapo.API.Menu.hideMenu")
            },
            showMenu: function () {
              return SapoApp.postMessage("Sapo.API.Menu.showMenu")
            },
          }
          SapoApp.openPopupFulfill = function (orderId, type, callbackSuccess, callbackError, serviceCode, deliveryServiceCode) {
            // type = "courier-manual" là đối tác thường, type = "courier-partner" là đối tác tích hợp
            var e = {
              orderId: orderId,
              type: type,
              serviceCode: serviceCode,
              deliveryServiceCode: deliveryServiceCode,
              callbackSucc: "var callbackSuccess = " + callbackSuccess,
              callbackErr: "var callbackError = " + callbackError,
            }
            return this.postMessage("Sapo.API.openPopupFulfill", e)
          }
          SapoApp.openPopupDeliveryFee = function (order, callbackSuccess, callbackError) {
            var e = {
              order: order,
              callbackSucc: "var callbackSuccess = " + callbackSuccess,
              callbackErr: "var callbackError = " + callbackError,
            }
            return this.postMessage("Sapo.API.openPopupDeliveryFee", e)
          }
          SapoApp.name = "SapoApp"
          return SapoApp
        })(_Sapo.AppBase))
    }.call(this)