declare module 'tosu_api_binding.js' {
  export type Filters = string | {
    field: string;
    keys: Filters[];
  };

  export interface CALCULATE_PP {
    path: string;
    mode: number;
    mods: number;
    acc: number;
    nGeki: number;
    nKatu: number;
    n300: number;
    n100: number;
    n50: number;
    nMisses: number;
    combo: number;
    passedObjects: number;
    clockRate: number;
  }

  export interface CALCULATE_PP_RESPONSE {
    difficulty: {
      mode: number;
      stars: number;
      isConvert: boolean;
      aim: number;
      speed: number;
      flashlight: number;
      sliderFactor: number;
      speedNoteCount: number;
      od: number;
      hp: number;
      nCircles: number;
      nSliders: number;
      nSpinners: number;
      ar: number;
      maxCombo: number;
    };
    state: {
      maxCombo: number;
      nGeki: number;
      nKatu: number;
      n300: number;
      n100: number;
      n50: number;
      misses: number;
    };
    pp: number;
    ppAim: number;
    ppFlashlight: number;
    ppSpeed: number;
    ppAccuracy: number;
    effectiveMissCount: number;
  }

  export interface WEBSOCKET_V1 {
    client: 'stable' | 'lazer';
    settings: {
      showInterface: boolean;
      folders: {
        game: string;
        skin: string;
        songs: string;
      };
    };
    menu: {
      mainMenu: {
        bassDensity: number;
      };
      state: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23;
      gameMode: 0 | 1 | 2 | 3;
      isChatEnabled: 0 | 1;
      bm: {
        time: {
          firstObj: number;
          current: number;
          full: number;
          mp3: number;
        };
        id: number;
        set: number;
        md5: string;
        rankedStatus: 0 | 1 | 2 | 4 | 5 | 6 | 7;
        metadata: {
          artist: string;
          artistOriginal: string;
          title: string;
          titleOriginal: string;
          mapper: string;
          difficulty: string;
        };
        stats: {
          AR: number;
          CS: number;
          OD: number;
          HP: number;
          SR: number;
          BPM: {
            realtime: number;
            common: number;
            min: number;
            max: number;
          };
          circles: number;
          sliders: number;
          spinners: number;
          holds: number;
          maxCombo: number;
          fullSR: number;
          memoryAR: number;
          memoryCS: number;
          memoryOD: number;
          memoryHP: number;
        };
        path: {
          full: string;
          folder: string;
          file: string;
          bg: string;
          audio: string;
        };
      };
      mods: {
        num: number;
        str: string;
      };
      pp: {
        '90': number;
        '91': number;
        '92': number;
        '93': number;
        '94': number;
        '95': number;
        '96': number;
        '97': number;
        '98': number;
        '99': number;
        '100': number;
        strains: number[];
        strainsAll: {
          series: {
            name: 'aim' | 'aimNoSliders' | 'flashlight' | 'speed' | 'color' | 'rhythm' | 'stamina' | 'movement' | 'strains';
            data: number[];
          }[];
          xaxis: number[];
        };
      };
    };
    gameplay: {
      gameMode: 0 | 1 | 2 | 3;
      name: string;
      score: number;
      accuracy: number;
      combo: {
        current: number;
        max: number;
      };
      hp: {
        normal: number;
        smooth: number;
      };
      hits: {
        '0': number;
        '50': number;
        '100': number;
        '300': number;
        geki: number;
        katu: number;
        sliderBreaks: number;
        grade: {
          current: 'XH' | 'X' | 'SH' | 'S' | 'A' | 'B' | 'C' | 'D';
          maxThisPlay: 'XH' | 'X' | 'SH' | 'S' | 'A' | 'B' | 'C' | 'D';
        };
        unstableRate: number;
        hitErrorArray: number[];
      };
      pp: {
        current: number;
        fc: number;
        maxThisPlay: number;
      };
      keyOverlay: {
        k1: { isPressed: boolean; count: number; };
        k2: { isPressed: boolean; count: number; };
        m1: { isPressed: boolean; count: number; };
        m2: { isPressed: boolean; count: number; };
      };
      leaderboard: {
        hasLeaderboard: boolean;
        isVisible: boolean;
        ourplayer: {
          name: string;
          score: number;
          combo: number;
          maxCombo: number;
          mods: string;
          h300: number;
          h100: number;
          h50: number;
          h0: number;
          team: number;
          position: number;
          isPassing: number;
        };
        slots: {
          name: string;
          score: number;
          combo: number;
          maxCombo: number;
          mods: string;
          h300: number;
          h100: number;
          h50: number;
          h0: number;
          team: number;
          position: number;
          isPassing: number;
        }[];
      };
      _isReplayUiHidden: boolean;
    };
    resultsScreen: {
      '0': number;
      '50': number;
      '100': number;
      '300': number;
      mode: 0 | 1 | 2 | 3;
      name: string;
      score: number;
      accuracy: number;
      maxCombo: number;
      mods: {
        num: number;
        str: string;
      };
      geki: number;
      katu: number;
      grade: 'XH' | 'X' | 'SH' | 'S' | 'A' | 'B' | 'C' | 'D';
      createdAt: string;
    };
    userProfile: {
      rawLoginStatus: 0 | 256 | 257 | 65537 | 65793;
      name: string;
      accuracy: number;
      rankedScore: number;
      id: number;
      level: number;
      playCount: number;
      playMode: 0 | 1 | 2 | 3;
      rank: number;
      countryCode: number;
      performancePoints: number;
      rawBanchoStatus: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;
      backgroundColour: string;
    };
    tourney: {
      manager: {
        ipcState: number;
        bestOF: number;
        teamName: {
          left: string;
          right: string;
        };
        stars: {
          left: number;
          right: number;
        };
        bools: {
          scoreVisible: boolean;
          starsVisible: boolean;
        };
        chat: {
          team: string;
          time: string;
          name: string;
          messageBody: string;
        }[];
        gameplay: {
          score: {
            left: number;
            right: number;
          };
        };
      };
      ipcClients: {
        team: string;
        spectating: {
          name: string;
          country: string;
          userID: number;
          accuracy: number;
          rankedScore: number;
          playCount: number;
          globalRank: number;
          totalPP: number;
        };
        gameplay: {
          gameMode: 0 | 1 | 2 | 3;
          name: string;
          score: number;
          accuracy: number;
          combo: {
            current: number;
            max: number;
          };
          hp: {
            normal: number;
            smooth: number;
          };
          hits: {
            '0': number;
            '50': number;
            '100': number;
            '300': number;
            geki: number;
            katu: number;
            sliderBreaks: number;
            unstableRate: number;
            hitErrorArray: number[];
          };
          mods: {
            num: number;
            str: string;
          };
        };
      }[];
    };
  }

  export interface WEBSOCKET_V2 {
    client: 'stable' | 'lazer';
    server: string;
    state: {
      number: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23;
      name: 'menu' | 'edit' | 'play' | 'exit' | 'selectEdit' | 'selectPlay' | 'selectDrawings' | 'resultScreen' | 'update' | 'busy' | 'unknown' | 'lobby' | 'matchSetup' | 'selectMulti' | 'rankingVs' | 'onlineSelection' | 'optionsOffsetWizard' | 'rankingTagCoop' | 'rankingTeam' | 'beatmapImport' | 'packageUpdater' | 'benchmark' | 'tourney' | 'charts';
    };
    session: {
      playTime: number;
      playCount: number;
    };
    settings: {
      interfaceVisible: boolean;
      replayUIVisible: boolean;
      chatVisibilityStatus: {
        number: 0 | 1 | 2;
        name: 'hidden' | 'visible' | 'visibleWithFriendsList';
      };
      leaderboard: {
        visible: boolean;
        type: {
          number: 0 | 1 | 2 | 3 | 4;
          name: 'local' | 'global' | 'selectedmods' | 'friends' | 'country';
        };
      };
      progressBar: {
        number: 0 | 1 | 2 | 3 | 4;
        name: 'off' | 'pie' | 'topRight' | 'bottomRight' | 'bottom';
      };
      bassDensity: number;
      resolution: {
        fullscreen: boolean;
        width: number;
        height: number;
        widthFullscreen: number;
        heightFullscreen: number;
      };
      client: {
        updateAvailable: boolean;
        branch: 0 | 1 | 2 | 3;
        version: string;
      };
      scoreMeter: {
        type: {
          number: 0 | 1 | 2;
          name: 'none' | 'colour' | 'error';
        };
        size: number;
      };
      cursor: {
        useSkinCursor: boolean;
        autoSize: boolean;
        size: number;
        menuSize: number;
      };
      mouse: {
        highPrecision: boolean;
        rawInput: boolean;
        disableButtons: boolean;
        disableWheel: boolean;
        sensitivity: number;
      };
      tablet: {
        enabled: boolean;
        x: number;
        y: number;
        width: number;
        height: number;
        ratation: number;
        pressureThreshold: number;
      };
      mania: {
        speedBPMScale: boolean;
        usePerBeatmapSpeedScale: boolean;
        scrollSpeed: number;
        scrollDirection: {
          number: number;
          name: 'up' | 'down';
        };
      };
      sort: {
        number: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
        name: 'artist' | 'bpm' | 'creator' | 'date' | 'difficulty' | 'length' | 'rank' | 'title';
      };
      group: {
        number: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19;
        name: 'none' | 'artist' | 'bPM' | 'creator' | 'date' | 'difficulty' | 'length' | 'rank' | 'myMaps' | 'search' | 'show_All' | 'title' | 'lastPlayed' | 'onlineFavourites' | 'maniaKeys' | 'mode' | 'collection' | 'rankedStatus';
      };
      skin: {
        useDefaultSkinInEditor: boolean;
        ignoreBeatmapSkins: boolean;
        tintSliderBall: boolean;
        useTaikoSkin: boolean;
        name: string;
      };
      mode: {
        number: 0 | 1 | 2 | 3;
        name: 'osu' | 'taiko' | 'fruits' | 'mania';
      };
      audio: {
        ignoreBeatmapSounds: boolean;
        useSkinSamples: boolean;
        volume: {
          masterInactive: number;
          master: number;
          music: number;
          effect: number;
        };
        offset: {
          universal: number;
        };
      };
      background: {
        dim: number;
        blur: number;
        video: boolean;
        storyboard: boolean;
      };
      keybinds: {
        osu: {
          k1: string;
          k2: string;
          smokeKey: string;
        };
        fruits: {
          k1: string;
          k2: string;
          Dash: string;
        };
        taiko: {
          innerLeft: string;
          innerRight: string;
          outerLeft: string;
          outerRight: string;
        };
        quickRetry: string;
      };
    };
    profile: {
      userStatus: {
        number: 0 | 256 | 257 | 65537 | 65793;
        name: 'reconnecting' | 'guest' | 'recieving_data' | 'disconnected' | 'connected';
      };
      banchoStatus: {
        number: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;
        name: 'idle' | 'afk' | 'playing' | 'editing' | 'modding' | 'multiplayer' | 'watching' | 'unknown' | 'testing' | 'submitting' | 'paused' | 'lobby' | 'multiplaying' | 'osuDirect';
      };
      id: number;
      name: string;
      mode: {
        number: 0 | 1 | 2 | 3;
        name: 'osu' | 'taiko' | 'fruits' | 'mania';
      };
      rankedScore: number;
      level: number;
      accuracy: number;
      pp: number;
      playCount: number;
      globalRank: number;
      countryCode: {
        number: number;
        name: string;
      };
      backgroundColour: string;
    };
    beatmap: {
      isKiai: boolean;
      isBreak: boolean;
      isConvert: boolean;
      time: {
        live: number;
        firstObject: number;
        lastObject: number;
        mp3Length: number;
      };
      status: {
        number: 0 | 1 | 2 | 4 | 5 | 6 | 7;
        name: 'unknown' | 'notSubmitted' | 'pending' | 'ranked' | 'approved' | 'qualified' | 'loved';
      };
      checksum: string;
      id: number;
      set: number;
      mode: {
        number: 0 | 1 | 2 | 3;
        name: 'osu' | 'taiko' | 'fruits' | 'mania';
      };
      artist: string;
      artistUnicode: string;
      title: string;
      titleUnicode: string;
      mapper: string;
      version: string;
      stats: {
        stars: {
          live: number;
          aim?: number;
          speed?: number;
          flashlight?: number;
          sliderFactor?: number;
          stamina?: number;
          rhythm?: number;
          color?: number;
          peak?: number;
          hitWindow?: number;
          total: number;
        };
        ar: { original: number; converted: number; };
        cs: { original: number; converted: number; };
        od: { original: number; converted: number; };
        hp: { original: number; converted: number; };
        bpm: {
          realtime: number;
          common: number;
          min: number;
          max: number;
        };
        objects: {
          circles: number;
          sliders: number;
          spinners: number;
          holds: number;
          total: number;
        };
        maxCombo: number;
      };
    };
    play: {
      playerName: string;
      mode: {
        number: 0 | 1 | 2 | 3;
        name: 'osu' | 'taiko' | 'fruits' | 'mania';
      };
      score: number;
      accuracy: number;
      healthBar: {
        normal: number;
        smooth: number;
      };
      hits: {
        '0': number;
        '50': number;
        '100': number;
        '300': number;
        geki: number;
        katu: number;
        sliderBreaks: number;
        sliderEndHits: number;
        sliderTickHits: number;
      };
      hitErrorArray: number[];
      combo: {
        current: number;
        max: number;
      };
      mods: {
        checksum: string;
        number: number;
        name: string;
        array: {
          acronym: "HD" | "HR" | "DT" | "NF" | "EZ" | "NC" | "HT" | "SD" | "PF" | "FL" | "RX" | "AP" | "AT" | "SO" | "V2" | "CN";
          settings?: object;
        }[];
        rate: number;
      };
      rank: {
        current: 'XH' | 'X' | 'SH' | 'S' | 'A' | 'B' | 'C' | 'D';
        maxThisPlay: 'XH' | 'X' | 'SH' | 'S' | 'A' | 'B' | 'C' | 'D';
      };
      pp: {
        current: number;
        fc: number;
        maxAchieved: number;
        maxAchievable: number;
        detailed: {
          current: {
            aim: number;
            speed: number;
            accuracy: number;
            difficulty: number;
            flashlight: number;
            total: number;
          };
          fc: {
            aim: number;
            speed: number;
            accuracy: number;
            difficulty: number;
            flashlight: number;
            total: number;
          };
        };
      };
      unstableRate: number;
    };
    leaderboard: {
      isFailed: boolean;
      position: number;
      team: number;
      id: number;
      name: string;
      score: number;
      accuracy: number;
      hits: {
        '0': number;
        '50': number;
        '100': number;
        '300': number;
        geki: number;
        katu: number;
      };
      combo: {
        current: number;
        max: number;
      };
      mods: {
        checksum: string;
        number: number;
        name: string;
        array: {
          acronym: string;
          settings?: object;
        }[];
        rate: number;
      };
      rank: 'XH' | 'X' | 'SH' | 'S' | 'A' | 'B' | 'C' | 'D';
    }[];
    performance: {
      accuracy: {
        '90': number;
        '91': number;
        '92': number;
        '93': number;
        '94': number;
        '95': number;
        '96': number;
        '97': number;
        '98': number;
        '99': number;
        '100': number;
      };
      graph: {
        series: {
          name: 'aim' | 'aimNoSliders' | 'flashlight' | 'speed' | 'color' | 'rhythm' | 'stamina' | 'movement' | 'strains';
          data: number[];
        }[];
        xaxis: number[];
      };
    };
    resultsScreen: {
      scoreId: number;
      playerName: string;
      mode: {
        number: 0 | 1 | 2 | 3;
        name: 'osu' | 'taiko' | 'fruits' | 'mania';
      };
      score: number;
      accuracy: number;
      hits: {
        '0': number;
        '50': number;
        '100': number;
        '300': number;
        geki: number;
        katu: number;
        sliderEndHits: number;
        sliderTickHits: number;
      };
      mods: {
        checksum: string;
        number: number;
        name: string;
        array: {
          acronym: string;
          settings?: object;
        }[];
        rate: number;
      };
      maxCombo: number;
      rank: 'XH' | 'X' | 'SH' | 'S' | 'A' | 'B' | 'C' | 'D';
      pp: {
        current: number;
        fc: number;
      };
      createdAt: string;
    };
    folders: {
      game: string;
      skin: string;
      songs: string;
      beatmap: string;
    };
    files: {
      beatmap: string;
      background: string;
      audio: string;
    };
    directPath: {
      beatmapFile: string;
      beatmapBackground: string;
      beatmapAudio: string;
      beatmapFolder: string;
      skinFolder: string;
    };
    tourney: {
      scoreVisible: boolean;
      starsVisible: boolean;
      ipcState: number;
      bestOF: number;
      team: {
        left: string;
        right: string;
      };
      points: {
        left: number;
        right: number;
      };
      chat: {
        team: string;
        name: string;
        message: string;
        timestamp: string;
      }[];
      totalScore: {
        left: number;
        right: number;
      };
      clients: {
        ipcId: number;
        team: 'left' | 'right';
        user: {
          id: number;
          name: string;
          country: string;
          accuracy: number;
          rankedScore: number;
          playCount: number;
          globalRank: number;
          totalPP: number;
        };
        beatmap: {
          stats: {
            stars: {
              live: number;
              aim?: number;
              speed?: number;
              flashlight?: number;
              sliderFactor?: number;
              stamina?: number;
              rhythm?: number;
              color?: number;
              peak?: number;
              hitWindow?: number;
              total: number;
            };
            ar: { original: number; converted: number; };
            cs: { original: number; converted: number; };
            od: { original: number; converted: number; };
            hp: { original: number; converted: number; };
            bpm: {
              realtime: number;
              common: number;
              min: number;
              max: number;
            };
            objects: {
              circles: number;
              sliders: number;
              spinners: number;
              holds: number;
              total: number;
            };
            maxCombo: number;
          };
        };
        play: {
          playerName: string;
          mode: {
            number: 0 | 1 | 2 | 3;
            name: 'osu' | 'taiko' | 'fruits' | 'mania';
          };
          score: number;
          accuracy: number;
          healthBar: {
            normal: number;
            smooth: number;
          };
          hits: {
            '0': number;
            '50': number;
            '100': number;
            '300': number;
            geki: number;
            katu: number;
            sliderBreaks: number;
            sliderEndHits: number;
            sliderTickHits: number;
          };
          hitErrorArray: number[];
          combo: {
            current: number;
            max: number;
          };
          mods: {
            checksum: string;
            number: number;
            name: string;
            array: {
              acronym: string;
              settings?: object;
            }[];
            rate: number;
          };
          rank: {
            current: 'XH' | 'X' | 'SH' | 'S' | 'A' | 'B' | 'C' | 'D';
            maxThisPlay: 'XH' | 'X' | 'SH' | 'S' | 'A' | 'B' | 'C' | 'D';
          };
          pp: {
            current: number;
            fc: number;
            maxAchieved: number;
            detailed: {
              current: {
                aim: number;
                speed: number;
                accuracy: number;
                difficulty: number;
                flashlight: number;
                total: number;
              };
              fc: {
                aim: number;
                speed: number;
                accuracy: number;
                difficulty: number;
                flashlight: number;
                total: number;
              };
            };
          };
          unstableRate: number;
        };
      }[];
    };
  }

  export interface WEBSOCKET_V2_PRECISE {
    currentTime: number;
    keys: {
      k1: {
        isPressed: boolean;
        count: number;
      };
      k2: {
        isPressed: boolean;
        count: number;
      };
      m1: {
        isPressed: boolean;
        count: number;
      };
      m2: {
        isPressed: boolean;
        count: number;
      };
    };
    hitErrors: number[];
    tourney: {
      ipcId: number;
      hitErrors: number[];
      keys: {
        k1: {
          isPressed: boolean;
          count: number;
        };
        k2: {
          isPressed: boolean;
          count: number;
        };
        m1: {
          isPressed: boolean;
          count: number;
        };
        m2: {
          isPressed: boolean;
          count: number;
        };
      };
    }[];
  }

  export default class WebSocketManager {
    version: string;
    host: string;
    sockets: { [key: string]: WebSocket };

    constructor(host?: string);

    createConnection(url: string, callback: (data: any) => void, filters?: Filters[]): void;

    api_v1(callback: (data: WEBSOCKET_V1) => void, filters?: Filters[]): void;

    api_v2(callback: (data: WEBSOCKET_V2) => void, filters?: Filters[]): void;

    api_v2_precise(callback: (data: WEBSOCKET_V2_PRECISE) => void, filters?: Filters[]): void;

    calculate_pp(params: CALCULATE_PP): Promise<CALCULATE_PP_RESPONSE | { error: string }>;

    getBeatmapOsuFile(file_path: string): Promise<string | { error: string }>;

    commands(callback: (data: { command: string; message: any }) => void): void;

    sendCommand(name: string, command: string | object, amountOfRetries?: number): void;

    close(url: string): void;
  }
}
