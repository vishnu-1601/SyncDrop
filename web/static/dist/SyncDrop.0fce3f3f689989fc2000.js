/*!
 * SyncDrop - Secure Text & Password Transfer
 *
 */
/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./app/client/SyncDrop.client.js"
/*!***************************************!*\
  !*** ./app/client/SyncDrop.client.js ***!
  \***************************************/
(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

"use strict";
eval("{/**\n * SyncDrop\n *\n * @author Sebastian Kersten (@supertaboo)\n */\n\n\n\n// import\nvar Client = __webpack_require__(/*! ./components/Client */ \"./app/client/components/Client.js\");\n\n// import external classes\nvar Module_ClipboardCopy = __webpack_require__(/*! clipboard-copy */ \"./node_modules/clipboard-copy/index.js\");\n\n// connect\ndocument.addEventListener('DOMContentLoaded', function () {\n  // 1. output credits and call for donation\n  if (console) {\n    console.log('SyncDrop - Secure Text & Password Transfer');\n    console.log('');\n    console.log('');\n  }\n\n  // 2. prepare\n  var sPort = window.location.port ? ':' + window.location.port : '';\n\n  // 3. compose\n  var sURL = window.location.protocol + '//' + window.location.hostname;\n\n  // ---\n\n  // 4. store\n  var elInterfaceContent = document.querySelector('[data-mimoto-id=\"interface-content\"]');\n  var elFooterCollapsed = document.querySelector('[data-mimoto-id=\"footer-collapsed\"]');\n  var elFooterCollapsedBackground = document.querySelector('[data-mimoto-id=\"footer-collapsed-background\"]');\n  var elFooterExpanded = document.querySelector('[data-mimoto-id=\"footer-expanded\"]');\n\n  // 5. define\n  this._toggleFooter = function (e) {\n    // a. read\n    var rectInterfaceContent = elInterfaceContent.getBoundingClientRect();\n\n    // b. calculate\n    var limit = Math.max(document.body.scrollHeight, document.body.offsetHeight, document.documentElement.clientHeight, document.documentElement.scrollHeight, document.documentElement.offsetHeight);\n\n    // c. toggle\n    if (window.scrollY > limit - window.innerHeight - elFooterExpanded.clientHeight + elFooterCollapsed.clientHeight) {\n      // I. toggle visibility\n      elFooterCollapsed.classList.add('animate');\n      elFooterCollapsed.classList.remove('show');\n    } else {\n      // I. toggle visibility\n      elFooterCollapsed.classList.add('show');\n    }\n  };\n\n  // 6. init\n  this._toggleFooter();\n\n  // 7. configure\n  // document.querySelector('[data-mimoto-id=\"footer-copylink\"]').addEventListener('click', function(sURL)\n  // {\n  //     // a. copy\n  //     Module_ClipboardCopy(sURL);\n  //\n  // }.bind(this, sURL));\n\n  // 8. configure\n  window.addEventListener('scroll', this._toggleFooter.bind(this));\n\n  // 9. configure\n  elFooterCollapsedBackground.addEventListener('click', function () {\n    // a. animated scroll\n    window.scrollTo({\n      top: document.body.scrollHeight,\n      left: 0,\n      behavior: 'smooth'\n    });\n  }.bind(this));\n\n  // 10. verify\n  if (!document.SyncDrop.autoRun) return;\n\n  // 11. startup\n  this.client = new Client(sURL + sPort);\n}, true);\n\n//# sourceURL=webpack://syncdrop/./app/client/SyncDrop.client.js?\n}");

/***/ },

/***/ "./app/client/components/Client.js"
/*!*****************************************!*\
  !*** ./app/client/components/Client.js ***!
  \*****************************************/
() {

eval("{throw new Error(\"Module build failed (from ./node_modules/babel-loader/lib/index.js):\\nSyntaxError: C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\app\\\\client\\\\components\\\\Client.js: Unexpected token (806:4)\\n\\n\\u001b[0m \\u001b[90m 804 |\\u001b[39m         \\u001b[90m// 5. verify and enable\\u001b[39m\\n \\u001b[90m 805 |\\u001b[39m         \\u001b[36mif\\u001b[39m (receivedData\\u001b[33m.\\u001b[39mpackageNumber \\u001b[33m===\\u001b[39m receivedData\\u001b[33m.\\u001b[39mpackageCount \\u001b[33m-\\u001b[39m \\u001b[35m1\\u001b[39m) \\n\\u001b[31m\\u001b[1m>\\u001b[22m\\u001b[39m\\u001b[90m 806 |\\u001b[39m     }\\u001b[33m,\\u001b[39m\\n \\u001b[90m     |\\u001b[39m     \\u001b[31m\\u001b[1m^\\u001b[22m\\u001b[39m\\n \\u001b[90m 807 |\\u001b[39m\\n \\u001b[90m 808 |\\u001b[39m     \\u001b[90m/**\\u001b[39m\\n \\u001b[90m 809 |\\u001b[39m \\u001b[90m     * Handle `DATA_RECEIVED`\\u001b[39m\\u001b[0m\\n    at constructor (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:365:19)\\n    at Parser.raise (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:6616:19)\\n    at Parser.unexpected (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:6636:16)\\n    at Parser.parseExprAtom (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11459:22)\\n    at Parser.parseExprSubscripts (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11098:23)\\n    at Parser.parseUpdate (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11083:21)\\n    at Parser.parseMaybeUnary (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11063:23)\\n    at Parser.parseMaybeUnaryOrPrivate (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10916:61)\\n    at Parser.parseExprOps (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10921:23)\\n    at Parser.parseMaybeConditional (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10898:23)\\n    at Parser.parseMaybeAssign (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10848:21)\\n    at Parser.parseExpressionBase (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10801:23)\\n    at C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10797:39\\n    at Parser.allowInAnd (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12438:16)\\n    at Parser.parseExpression (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10797:17)\\n    at Parser.parseStatementContent (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12912:23)\\n    at Parser.parseStatementLike (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12784:17)\\n    at Parser.parseStatementOrSloppyAnnexBFunctionDeclaration (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12774:17)\\n    at Parser.parseIfStatement (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:13147:28)\\n    at Parser.parseStatementContent (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12813:21)\\n    at Parser.parseStatementLike (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12784:17)\\n    at Parser.parseStatementOrSloppyAnnexBFunctionDeclaration (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12774:17)\\n    at Parser.parseIfStatement (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:13147:28)\\n    at Parser.parseStatementContent (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12813:21)\\n    at Parser.parseStatementLike (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12784:17)\\n    at Parser.parseStatementListItem (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12764:17)\\n    at Parser.parseBlockOrModuleBlockBody (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:13333:61)\\n    at Parser.parseBlockBody (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:13326:10)\\n    at Parser.parseBlock (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:13314:10)\\n    at Parser.parseFunctionBody (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12117:24)\\n    at Parser.parseFunctionBodyAndFinish (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12103:10)\\n    at C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:13462:12\\n    at Parser.withSmartMixTopicForbiddingContext (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12420:14)\\n    at Parser.parseFunction (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:13461:10)\\n    at Parser.parseFunctionOrFunctionSent (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11584:17)\\n    at Parser.parseExprAtom (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11359:21)\\n    at Parser.parseExprSubscripts (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11098:23)\\n    at Parser.parseUpdate (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11083:21)\\n    at Parser.parseMaybeUnary (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11063:23)\\n    at Parser.parseMaybeUnaryOrPrivate (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10916:61)\\n    at Parser.parseExprOps (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10921:23)\\n    at Parser.parseMaybeConditional (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10898:23)\\n    at Parser.parseMaybeAssign (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10848:21)\\n    at C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10817:39\\n    at Parser.allowInAnd (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12443:12)\\n    at Parser.parseMaybeAssignAllowIn (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:10817:17)\\n    at Parser.parseMaybeAssignAllowInOrVoidPattern (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:12510:17)\\n    at Parser.parseObjectProperty (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11967:83)\\n    at Parser.parseObjPropValue (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11995:100)\\n    at Parser.parsePropertyDefinition (C:\\\\Users\\\\vishn\\\\OneDrive\\\\Desktop\\\\SyncDrop\\\\node_modules\\\\@babel\\\\parser\\\\lib\\\\index.js:11932:17)\");\n\n//# sourceURL=webpack://syncdrop/./app/client/components/Client.js?\n}");

/***/ },

/***/ "./node_modules/clipboard-copy/index.js"
/*!**********************************************!*\
  !*** ./node_modules/clipboard-copy/index.js ***!
  \**********************************************/
(module) {

eval("{/*! clipboard-copy. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */\n/* global DOMException */\n\nmodule.exports = clipboardCopy\n\nfunction makeError () {\n  return new DOMException('The request is not allowed', 'NotAllowedError')\n}\n\nasync function copyClipboardApi (text) {\n  // Use the Async Clipboard API when available. Requires a secure browsing\n  // context (i.e. HTTPS)\n  if (!navigator.clipboard) {\n    throw makeError()\n  }\n  return navigator.clipboard.writeText(text)\n}\n\nasync function copyExecCommand (text) {\n  // Put the text to copy into a <span>\n  const span = document.createElement('span')\n  span.textContent = text\n\n  // Preserve consecutive spaces and newlines\n  span.style.whiteSpace = 'pre'\n  span.style.webkitUserSelect = 'auto'\n  span.style.userSelect = 'all'\n\n  // Add the <span> to the page\n  document.body.appendChild(span)\n\n  // Make a selection object representing the range of text selected by the user\n  const selection = window.getSelection()\n  const range = window.document.createRange()\n  selection.removeAllRanges()\n  range.selectNode(span)\n  selection.addRange(range)\n\n  // Copy text to the clipboard\n  let success = false\n  try {\n    success = window.document.execCommand('copy')\n  } finally {\n    // Cleanup\n    selection.removeAllRanges()\n    window.document.body.removeChild(span)\n  }\n\n  if (!success) throw makeError()\n}\n\nasync function clipboardCopy (text) {\n  try {\n    await copyClipboardApi(text)\n  } catch (err) {\n    // ...Otherwise, use document.execCommand() fallback\n    try {\n      await copyExecCommand(text)\n    } catch (err2) {\n      throw (err2 || err || makeError())\n    }\n  }\n}\n\n\n//# sourceURL=webpack://syncdrop/./node_modules/clipboard-copy/index.js?\n}");

/***/ },

/***/ "./app/client/SyncDrop.client.scss"
/*!*****************************************!*\
  !*** ./app/client/SyncDrop.client.scss ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://syncdrop/./app/client/SyncDrop.client.scss?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	__webpack_require__("./app/client/SyncDrop.client.js");
/******/ 	var __webpack_exports__ = __webpack_require__("./app/client/SyncDrop.client.scss");
/******/ 	
/******/ })()
;