const configsStructure = [
  {
    key: 'app',
    label: 'app',
    items: [
      {
        key: 'appBootLaunch',
        label: 'appBootLaunch',
        type: 'toggle',
      },
      {
        key: 'appPipEnable',
        label: 'appPipEnable',
        type: 'toggle',
      },
      {
        key: 'appExitConfirm',
        label: 'appExitConfirm',
        type: 'toggle',
      },
      {
        key: 'appLanguage',
        label: 'appLanguage',
        type: 'select',
        options: [
          { label: 'English', value: 'EN_US' },
          { label: '简体中文', value: 'ZH_CN' },
        ],
      },
      {
        key: 'appStartScreen',
        label: 'appStartScreen',
        type: 'select',
        options: [
          { label: 'screenDashboard', value: 'Dashboard' },
          { label: 'screenLive', value: 'Live' },
          { label: 'screenChannels', value: 'Channels' },
          { label: 'screenFavorites', value: 'Favorites' }
        ],
      },
    ]
  },
  {
    key: 'channelSource',
    label: 'channelSource',
    items: [
      {
        key: 'channelSourceList',
        label: 'channelSourceList',
        type: 'array',
        item: {
          type: 'object',
          properties: [
            {
              key: 'name',
              label: 'channelSourceName',
              type: 'text',
            },
            {
              key: 'uri',
              label: 'channelSourceUri',
              type: 'uri',
              specParams: ['cache-time', 'ua', 'vp-ua', 'proxy', 'vp-proxy'],
            },
            {
              key: 'epgUriList',
              label: 'channelSourceEpgUriList',
              type: 'array',
              item: { type: 'text' },
            },
          ],
        },
      },
    ],
  },
  {
    key: 'channel',
    label: 'channel',
    items: [
      {
        key: 'channelNumberShow',
        label: 'channelNumberShow',
        type: 'toggle',
      },
      {
        key: 'channelLogoShow',
        label: 'channelLogoShow',
        type: 'toggle',
      },
      {
        key: 'channelLogoProvider',
        label: 'channelLogoProvider',
        type: 'text',
      },
      {
        key: 'channelPreviewShow',
        label: 'channelPreviewShow',
        type: 'toggle',
      },
      {
        key: 'channelPreviewParallelCount',
        label: 'channelPreviewParallelCount',
        type: 'number',
      },
      {
        key: 'channelRecentEnable',
        label: 'channelRecentEnable',
        type: 'toggle',
      },
      {
        key: 'channelMergeSimilar',
        label: 'channelMergeSimilar',
        type: 'toggle',
      },
      {
        key: 'channelFavoriteShowAllSource',
        label: 'channelFavoriteShowAllSource',
        type: 'toggle',
      },
      {
        key: 'channelLineCountShow',
        label: 'channelLineCountShow',
        type: 'toggle',
      },
      {
        key: 'epgProgrammePlaceholderEnable',
        label: 'epgProgrammePlaceholderEnable',
        type: 'toggle',
      },
      {
        key: 'channelAliasList',
        label: 'channelAliasList',
        type: 'array',
        item: { type: 'text' },
      },
      {
        key: 'channelLinePlaybackSeekMode',
        label: 'channelLinePlaybackSeekMode',
        type: 'select',
        options: [
          { label: 'channelLinePlaybackSeekModePlayerSeekTo', value: 'PLAYER_SEEK_TO' },
          { label: 'channelLinePlaybackSeekModeReloadUrl', value: 'RELOAD_URL' },
        ],
      },
    ],
  },
  {
    key: 'ui',
    label: 'ui',
    items: [
      {
        key: 'uiNetworkSpeedShow',
        label: 'uiNetworkSpeedShow',
        type: 'toggle',
      },
      {
        key: 'uiPlaybackTagShow',
        label: 'uiPlaybackTagShow',
        type: 'toggle',
      },
      {
        key: 'uiFocusOptimize',
        label: 'uiFocusOptimize',
        type: 'toggle',
      },
      {
        key: 'uiLazyRender',
        label: 'uiLazyRender',
        type: 'toggle',
      },
      {
        key: 'uiLazyRenderParallelCount',
        label: 'uiLazyRenderParallelCount',
        type: 'number',
      },
      {
        key: 'uiLazyRenderInterval',
        label: 'uiLazyRenderInterval',
        type: 'number',
      },
      {
        key: 'uiListAnimation',
        label: 'uiListAnimation',
        type: 'toggle',
      },
      {
        key: 'uiTimeShowMode',
        label: 'uiTimeShowMode',
        type: 'select',
        options: [
          { label: 'timeShowModeHidden', value: 'HIDDEN' },
          { label: 'timeShowModeAlways', value: 'ALWAYS' },
          { label: 'timeShowModeEveryHour', value: 'EVERY_HOUR' },
          { label: 'timeShowModeHalfHour', value: 'HALF_HOUR' },
        ],
      },
      {
        key: 'uiChannelsWidgetShowContent',
        label: 'uiChannelsWidgetShowContent',
        type: 'select',
        options: [
          { label: 'channelsWidgetShowContentChannels', value: 'CHANNELS' },
          { label: 'channelsWidgetShowContentGroupsAndChannels', value: 'GROUPS_AND_CHANNELS' },
        ],
      },
      {
        key: 'uiDensityScaleRatio',
        label: 'uiDensityScaleRatio',
        type: 'number',
      },
      {
        key: 'uiFontScaleRatio',
        label: 'uiFontScaleRatio',
        type: 'number',
      },
    ],
  },
  {
    key: 'control',
    label: 'control',
    items: [
      {
        key: 'controlChannelGroupInnerLoop',
        label: 'controlChannelGroupInnerLoop',
        type: 'toggle',
      },
      {
        key: 'controlKeyActions',
        label: 'controlKeyActions',
        type: 'map',
        itemKey: {
          type: 'select',
          options: [
            { label: 'controlKeyOnUp', value: 'ON_UP' },
            { label: 'controlKeyOnDown', value: 'ON_DOWN' },
            { label: 'controlKeyOnLeft', value: 'ON_LEFT' },
            { label: 'controlKeyOnRight', value: 'ON_RIGHT' },
            { label: 'controlKeyOnSelect', value: 'ON_SELECT' },
            { label: 'controlKeyOnLongUp', value: 'ON_LONG_UP' },
            { label: 'controlKeyOnLongDown', value: 'ON_LONG_DOWN' },
            { label: 'controlKeyOnLongLeft', value: 'ON_LONG_LEFT' },
            { label: 'controlKeyOnLongRight', value: 'ON_LONG_RIGHT' },
            { label: 'controlKeyOnLongSelect', value: 'ON_LONG_SELECT' },
            { label: 'controlKeyOnNumber', value: 'ON_NUMBER' },
            { label: 'controlKeyOnTopStart', value: 'ON_TOP_START' },
            { label: 'controlKeyOnTopCenter', value: 'ON_TOP_CENTER' },
            { label: 'controlKeyOnTopEnd', value: 'ON_TOP_END' },
            { label: 'controlKeyOnBottomStart', value: 'ON_BOTTOM_START' },
            { label: 'controlKeyOnBottomCenter', value: 'ON_BOTTOM_CENTER' },
            { label: 'controlKeyOnBottomEnd', value: 'ON_BOTTOM_END' },
            { label: 'controlKeyOnCenterStart', value: 'ON_CENTER_START' },
            { label: 'controlKeyOnCenterCenterStart', value: 'ON_CENTER_CENTER_START' },
            { label: 'controlKeyOnCenterCenterCenter', value: 'ON_CENTER_CENTER_CENTER' },
            { label: 'controlKeyOnCenterCenterEnd', value: 'ON_CENTER_CENTER_END' },
            { label: 'controlKeyOnCenterEnd', value: 'ON_CENTER_END' },
            { label: 'controlKeyOnLongTopStart', value: 'ON_LONG_TOP_START' },
            { label: 'controlKeyOnLongTopCenter', value: 'ON_LONG_TOP_CENTER' },
            { label: 'controlKeyOnLongTopEnd', value: 'ON_LONG_TOP_END' },
            { label: 'controlKeyOnLongBottomStart', value: 'ON_LONG_BOTTOM_START' },
            { label: 'controlKeyOnLongBottomCenter', value: 'ON_LONG_BOTTOM_CENTER' },
            { label: 'controlKeyOnLongBottomEnd', value: 'ON_LONG_BOTTOM_END' },
            { label: 'controlKeyOnLongCenterStart', value: 'ON_LONG_CENTER_START' },
            { label: 'controlKeyOnLongCenterCenterStart', value: 'ON_LONG_CENTER_CENTER_START' },
            { label: 'controlKeyOnLongCenterCenterCenter', value: 'ON_LONG_CENTER_CENTER_CENTER' },
            { label: 'controlKeyOnLongCenterCenterEnd', value: 'ON_LONG_CENTER_CENTER_END' },
            { label: 'controlKeyOnLongCenterEnd', value: 'ON_LONG_CENTER_END' },
          ]
        },
        itemValue: {
          type: 'select',
          options: [
            { label: 'controlKeyActionNone', value: 'NONE' },
            { label: 'controlKeyActionPreviousChannel', value: 'PREVIOUS_CHANNEL' },
            { label: 'controlKeyActionNextChannel', value: 'NEXT_CHANNEL' },
            { label: 'controlKeyActionPreviousLine', value: 'PREVIOUS_LINE' },
            { label: 'controlKeyActionNextLine', value: 'NEXT_LINE' },
            { label: 'controlKeyActionChannelNoSelect', value: 'CHANNEL_NO_SELECT' },
            { label: 'controlKeyActionChannels', value: 'CHANNELS' },
            { label: 'controlKeyActionQuickOp', value: 'QUICK_OP' },
            { label: 'controlKeyActionChannelSourceList', value: 'CHANNEL_SOURCE_LIST' },
            { label: 'controlKeyActionEpgProgrammeList', value: 'EPG_PROGRAMME_LIST' },
            { label: 'controlKeyActionChannelLineList', value: 'CHANNEL_LINE_LIST' },
            { label: 'controlKeyActionVideoPlayerDisplayModeList', value: 'VIDEO_PLAYER_DISPLAY_MODE_LIST' },
            { label: 'controlKeyActionVideoPlayerFactoryList', value: 'VIDEO_PLAYER_FACTORY_LIST' },
            { label: 'controlKeyActionVideoPlayerVideoTrackList', value: 'VIDEO_PLAYER_VIDEO_TRACK_LIST' },
            { label: 'controlKeyActionVideoPlayerAudioTrackList', value: 'VIDEO_PLAYER_AUDIO_TRACK_LIST' },
            { label: 'controlKeyActionVideoPlayerSubtitleTrackList', value: 'VIDEO_PLAYER_SUBTITLE_TRACK_LIST' },
            { label: 'controlKeyActionVideoPlayerController', value: 'VIDEO_PLAYER_CONTROLLER' },
            { label: 'controlKeyActionTimingClose', value: 'TIMING_CLOSE' },
          ],
        },
      }
    ],
  },
  {
    key: 'videoPlayer',
    label: 'videoPlayer',
    items: [
      {
        key: 'videoPlayerSoftDecodePrefer',
        label: 'videoPlayerSoftDecodePrefer',
        type: 'toggle',
      },
      {
        key: 'videoPlayerStopPrevious',
        label: 'videoPlayerStopPrevious',
        type: 'toggle',
      },
      {
        key: 'videoPlayerUrlPositionAutoSave',
        label: 'videoPlayerUrlPositionAutoSave',
        type: 'toggle',
      },
      {
        key: 'videoPlayerUrlConfigAutoSave',
        label: 'videoPlayerUrlConfigAutoSave',
        type: 'toggle',
      },
      {
        key: 'videoPlayerCompatible',
        label: 'videoPlayerCompatible',
        type: 'toggle',
      },
      {
        key: 'videoPlayerFactory',
        label: 'videoPlayerFactory',
        type: 'select',
        options: [
          { label: 'videoPlayerMedia3', value: 'Media3VideoPlayer.Factory' },
          { label: 'videoPlayerIjk', value: 'IjkVideoPlayer.Factory' },
          { label: 'videoPlayerMpv', value: 'MPVVideoPlayer.Factory' },
          { label: 'videoPlayerSystem', value: 'SystemVideoPlayer.Factory' },
          { label: 'videoPlayerWebview', value: 'WebviewVideoPlayer.Factory' },
        ],
      },
      {
        key: 'videoPlayerLoadTimeout',
        label: 'videoPlayerLoadTimeout',
        type: 'number',
      },
      {
        key: 'videoPlayerDisplayMode',
        label: 'videoPlayerDisplayMode',
        type: 'select',
        options: [
          { label: 'displayModeOriginal', value: 'ORIGINAL' },
          { label: 'displayModeFill', value: 'FILL' },
          { label: 'displayModeCrop', value: 'CROP' },
          { label: 'displayMode4_3', value: 'FOUR_THREE' },
          { label: 'displayMode16_9', value: 'SIXTEEN_NINE' },
          { label: 'displayModeWide', value: 'WIDE' },
        ],
      },
      {
        key: 'videoPlayerRenderType',
        label: 'videoPlayerRenderType',
        type: 'select',
        options: [
          { label: 'SurfaceView', value: 'SURFACE_VIEW' },
          { label: 'TextureView', value: 'TEXTURE_VIEW' },
        ],
      },
      {
        key: 'videoPlayerRtspTransportTcp',
        label: 'videoPlayerRtspTransportTcp',
        type: 'select',
        options: [
          { label: 'TCP', value: true },
          { label: 'UDP', value: false },
        ],
      },
      {
        key: 'videoPlayerUserAgent',
        label: 'videoPlayerUserAgent',
        type: 'text',
      },
      {
        key: 'videoPlayerHeaders',
        label: 'videoPlayerHeaders',
        type: 'map',
        itemKey: { type: 'text' },
        itemValue: { type: 'text' },
      },
      {
        key: 'videoPlayerFeatureConfig',
        label: 'videoPlayerFeatureConfig',
        type: 'map',
        itemKey: { type: 'text' },
        itemValue: {
          type: 'object',
          properties: [
            {
              key: 'factory',
              label: 'videoPlayerFactory',
              type: 'select',
              options: [
                { label: 'videoPlayerMedia3', value: 'Media3VideoPlayer.Factory' },
                { label: 'videoPlayerIjk', value: 'IjkVideoPlayer.Factory' },
                { label: 'videoPlayerMpv', value: 'MPVVideoPlayer.Factory' },
                { label: 'videoPlayerSystem', value: 'SystemVideoPlayer.Factory' },
                { label: 'videoPlayerWebview', value: 'WebviewVideoPlayer.Factory' },
              ],
              default: 'Media3VideoPlayer.Factory',
            },
            {
              key: 'displayMode',
              label: 'videoPlayerDisplayMode',
              type: 'select',
              options: [
                { label: 'displayModeOriginal', value: 'ORIGINAL' },
                { label: 'displayModeFill', value: 'FILL' },
                { label: 'displayModeCrop', value: 'CROP' },
                { label: 'displayMode4_3', value: 'FOUR_THREE' },
                { label: 'displayMode16_9', value: 'SIXTEEN_NINE' },
                { label: 'displayModeWide', value: 'WIDE' },
              ],
              default: 'ORIGINAL',
            },
            {
              key: 'softDecodePrefer',
              label: 'videoPlayerSoftDecodePrefer',
              type: 'toggle',
              default: false,
            },
            {
              key: 'rotation',
              label: 'videoPlayerRotation',
              type: 'number',
              default: 0,
            },
            {
              key: 'volume',
              label: 'videoPlayerVolume',
              type: 'number',
              default: 1,
            },
            {
              key: 'speed',
              label: 'videoPlayerSpeed',
              type: 'number',
              default: 1,
            },
          ],
        },
      },
    ],
  },
  {
    key: 'subtitle',
    label: 'subtitle',
    items: [
      {
        key: 'subtitleFontSize',
        label: 'subtitleFontSize',
        type: 'number',
      },
      {
        key: 'subtitleBottomPadding',
        label: 'subtitleBottomPadding',
        type: 'number',
      },
      {
        key: 'subtitleTextColor',
        label: 'subtitleTextColor',
        type: 'color',
      },
      {
        key: 'subtitleBackgroundColor',
        label: 'subtitleBackgroundColor',
        type: 'color',
      },
    ],
  },
  {
    key: 'network',
    label: 'network',
    items: [
      {
        key: 'networkRequestTimeout',
        label: 'networkRequestTimeout',
        type: 'number',
      },
      {
        key: 'networkRequestRetryCount',
        label: 'networkRequestRetryCount',
        type: 'number',
      },
      {
        key: 'networkRequestRetryInterval',
        label: 'networkRequestRetryInterval',
        type: 'number',
      },
      {
        key: 'networkDoh',
        label: 'networkDoh',
        type: 'object',
        properties: [
          {
            key: 'label',
            label: 'dohLabel',
            type: 'text',
          },
          {
            key: 'url',
            label: 'dohUri',
            type: 'text',
          },
          {
            key: 'hosts',
            label: 'dohHosts',
            type: 'array',
            item: { type: 'text' },
          },
        ],
      },
      {
        key: 'networkUserAgent',
        label: 'networkUserAgent',
        type: 'text',
      },
      {
        key: 'networkProxy',
        label: 'networkProxy',
        type: 'map',
        itemKey: { type: 'text' },
        itemValue: { type: 'text' },
      },
      {
        key: 'networkProxyRule',
        label: 'networkProxyRule',
        type: 'map',
        itemKey: { type: 'text' },
        itemValue: { type: 'array', item: { type: 'text' }, },
      },
    ],
  },
  {
    key: 'update',
    label: 'update',
    items: [
      {
        key: 'updateForceConfirm',
        label: 'updateForceConfirm',
        type: 'toggle',
      },
      {
        key: 'updateUri',
        label: 'updateUri',
        type: 'text',
      },
    ],
  },
  {
    key: 'webView',
    label: 'webView',
    items: [
      {
        key: 'webViewFactory',
        label: 'webViewFactory',
        type: 'select',
        options: [
          { label: 'webViewSystem', value: 'SystemWebView.Factory' },
          { label: 'webViewTbsX5', value: 'TbsX5WebView.Factory' },
        ],
      },
      {
        key: 'webViewUserAgent',
        label: 'webViewUserAgent',
        type: 'text',
      },
      {
        key: 'webViewPreload',
        label: 'webViewPreload',
        type: 'text',
      },
      {
        key: 'webViewRequestBlocking',
        label: 'webViewRequestBlocking',
        type: 'text',
      },
      {
        key: 'webViewPackageName',
        label: 'webViewPackageName',
        type: 'text',
      },
    ],
  },
  {
    key: 'theme',
    label: 'theme',
    items: [
      {
        'key': 'themeDarkMode',
        label: 'themeDarkMode',
        type: 'toggle',
      },
      {
        key: 'themeConfig',
        label: 'themeConfig',
        type: 'object',
        properties: [
          {
            key: 'groupName',
            label: 'themeConfigGroupName',
            type: 'text',
          },
          {
            key: 'name',
            label: 'themeConfigName',
            type: 'text',
          },
          {
            key: 'light',
            label: 'themeLight',
            type: 'object',
            properties: [
              {
                key: 'wallpaper',
                label: 'themeWallpaper',
                type: 'object',
                properties: [
                  {
                    key: 'image',
                    label: 'themeWallpaperImage',
                    type: 'text',
                  },
                ],
              },
              {
                key: 'colorScheme',
                label: 'themeColorScheme',
                type: 'map',
                itemKey: { type: 'text' },
                itemValue: { type: 'color' },
              },
            ],
          },
          {
            key: 'dark',
            label: 'themeDark',
            type: 'object',
            properties: [
              {
                key: 'wallpaper',
                label: 'themeWallpaper',
                type: 'object',
                properties: [
                  {
                    key: 'image',
                    label: 'themeWallpaperImage',
                    type: 'text',
                  },
                ],
              },
              {
                key: 'colorScheme',
                label: 'themeColorScheme',
                type: 'map',
                itemKey: { type: 'text' },
                itemValue: { type: 'color' },
              },
            ],
          },
        ],
      }
    ],
  },
  {
    key: 'sync',
    label: 'sync',
    items: [
      {
        key: 'syncUri',
        label: 'syncUri',
        type: 'text',
      },
      {
        key: 'syncAutoPush',
        label: 'syncAutoPush',
        type: 'toggle',
      },
      {
        key: 'syncAutoPull',
        label: 'syncAutoPull',
        type: 'toggle',
      },
    ],
  },
  {
    key: 'startupProgram',
    label: 'startupProgram',
    items: [
      {
        key: 'startupPrograms',
        label: 'startupPrograms',
        type: 'array',
        item: {
          type: 'object',
          properties: [
            {
              key: 'name',
              label: 'startupProgramName',
              type: 'text',
            },
            {
              key: 'uri',
              label: 'startupProgramUri',
              type: 'uri',
              specParams: ['cache-time'],
            },
            {
              key: 'args',
              label: 'startupProgramArgs',
              type: 'array',
              item: { type: 'text' },
            },
          ],
        },
      },
    ],
  },
  {
    key: 'plugin',
    label: 'plugin',
    items: [
      {
        key: 'pluginParams',
        label: 'pluginParams',
        type: 'map',
        itemKey: { type: 'text' },
        itemValue: { type: 'map', itemKey: { type: 'text' }, itemValue: { type: 'text' } },
        default: {
          'IjkVideoPlayerPlugin': {
            'analyzeduration': "2000000",
            'probesize': "4096000",
            'min-frames': "5",
          },
        },
      },
    ]
  },
  {
    key: 'debug',
    label: 'debug',
    items: [
      {
        key: 'debugDeveloperMode',
        label: 'debugDeveloperMode',
        type: 'toggle',
      },
      {
        key: 'debugShowLayoutGrids',
        label: 'debugShowLayoutGrids',
        type: 'toggle',
      },
      {
        key: 'debugShowVideoPlayerInfo',
        label: 'debugShowVideoPlayerInfo',
        type: 'toggle',
      },
      {
        key: 'debugShowMonitor',
        label: 'debugShowMonitor',
        type: 'toggle',
      },
    ],
  },
];
