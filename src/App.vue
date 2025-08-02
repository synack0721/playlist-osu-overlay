<script setup lang="ts">
import TosuWSManager from "./tosu_api_binding.js"
import type {WEBSOCKET_V2} from "tosu_api_binding.js";
import {computed, nextTick, onMounted, ref, watch} from "vue";
import {TransitionPresets, useScroll, useTransition} from "@vueuse/core";
import Maquette from "./components/Maquette.vue";
import TrianglePlaceHolder from "./components/TrianglePlaceHolder.vue";
import {drawTriangles} from "./assets/triangles"

const host = '127.0.0.1:24050'

const debugMode = ref(false)

const socket = new TosuWSManager(host);

class PlayRecord {
  end: boolean
  retry: boolean
  finish: boolean
  beatmap: WEBSOCKET_V2["beatmap"]
  sr: number
  play: WEBSOCKET_V2["play"]
  background: string

  constructor(props: {
    end: boolean;
    retry: boolean;
    finish: boolean;
    beatmap: WEBSOCKET_V2["beatmap"];
    play: WEBSOCKET_V2["play"];
    background: string;
  }) {
    this.end = props.end;
    this.retry = props.retry;
    this.finish = props.finish;
    this.beatmap = props.beatmap;
    this.play = props.play;
    this.background = props.background;
    this.sr = this.beatmap.stats.stars.total;
  }
}

const modeAbbrToPic = {
  "HD": "hidden.png",
  "HR": "hardrock.png",
  "DT": "doubletime.png",
  "NF": "nofail.png",
  "EZ": "easy.png",
  "NC": "nightcore.png",
  "HT": "halftime.png",
  "SD": "suddendeath.png",
  "PF": "perfect.png",
  "FL": "flashlight.png",
  "RX": "relax.png",
  "AP": "autopilot.png",
  "AT": "autoplay.png",
  "CN": "autoplay.png",
  "SO": "spunout.png",
  "V2": "v2.png",
};

const history = ref<PlayRecord[]>([]);

const listContainer = ref<HTMLElement | null>(null);
const {y} = useScroll(listContainer);
const targetScroll = ref(0);
const smoothScroll = useTransition(targetScroll, {
  duration: 800,
  transition: TransitionPresets.easeInOutCubic,
});
watch(smoothScroll, () => y.value = smoothScroll.value - (listContainer.value?.clientHeight || 0));

const maintainHistory = () => {
  let songSelectCooldown = 2; // skip first several data packet to prevent tosu capture dirty data
  return (data: WEBSOCKET_V2) => {
    const lastRecord = history.value.at(-1);
    switch (data.state.name) {
      case "play":
        // only after play time > 8s or hit 30+ object will this play be recorded
        if (songSelectCooldown > 0) {
          // when select song too fast, beatmap.time.live will fill with last play's data, causing record make too soon.
          // so drop first few packet to get correct data
          songSelectCooldown -= 1
          break;
        }
        // if retry, end previous record
        if (lastRecord && !lastRecord.end && data.beatmap.time.live < lastRecord.beatmap.time.live) {
          lastRecord.end = true
          break;
        }

        const tth = data.play.hits["50"] + data.play.hits["100"] + data.play.hits["300"]

        if (!(data.beatmap.time.live > 6000 || tth >= 30)) break;

        if (!lastRecord || lastRecord.end) {
          // create new record
          const currentPlay = new PlayRecord({
            end: false,
            finish: false,
            retry: lastRecord?.beatmap.id === data.beatmap.id,
            beatmap: data.beatmap,
            play: data.play,
            background: `http://${host}/Songs/${data.folders.beatmap}/${data.files.background}`,
          })
          history.value.push(currentPlay);
          // console.log(history.value)
          break;
        } else {
          // update record
          lastRecord.play = data.play
          lastRecord.beatmap.time = data.beatmap.time
        }
        break;
      case "resultScreen":
        if (!lastRecord) break;
        lastRecord.end = true;
        lastRecord.finish = true;
        break;
      case "selectPlay":
        songSelectCooldown = 2;
        if (lastRecord) {
          lastRecord.end = true;
        }
        break;
      default:
        if (lastRecord && !lastRecord.end) {
          lastRecord.end = true
        }
    }
  }
};

const processWSData = maintainHistory();

onMounted(() => {
  socket.api_v2(data => processWSData(data));
  drawTriangles();
  scrollToBottom();
})

function addRandomRecord() {
  const newItem = {...history.value.at(Math.round(Math.random() * (history.value.length - 1)))};
  history.value.push(newItem);
}

// const rankPalette = {
//   "XH": "rgba(222,222,222,0.9)",
//   "X": "rgba(247,212,92,0.9)",
//   "SH": "rgba(222,222,222,0.9)",
//   "S": "rgba(247,212,92,0.9)",
//   "A": "rgba(33,172,55,0.9)",
//   "B": "rgba(1,160,232,0.9)",
//   "C": "rgba(152,33,237,0.9)",
//   "D": "rgba(255,87,73,0.9)",
//   "F": "#FFFFFF30"
// }

function beatmapSRPalette(star: number) {
  const fixedStar = +star.toFixed(2);
  let bgColor: string;
  let textColor: string;

  if (fixedStar >= 10) {
    bgColor = "#222222";
    textColor = "#f7d45c";
  } else if (fixedStar >= 9) {
    bgColor = "#361018";
    textColor = "#f7d45c";
  } else if (fixedStar >= 8) {
    bgColor = "#181852";
    textColor = "#f7d45c";
  } else if (fixedStar >= 7.5) {
    bgColor = "#26257f";
    textColor = "#f7d45c";
  } else if (fixedStar >= 7) {
    bgColor = "#312f9f";
    textColor = "#f7d45c";
  } else if (fixedStar >= 6.5) {
    bgColor = "#4942b3";
    textColor = "#f7d45c";
  } else if (fixedStar >= 6) {
    bgColor = "#7d4ec2";
    textColor = "#ffffff";
  } else if (fixedStar >= 5.5) {
    bgColor = "#c351da";
    textColor = "#ffffff";
  } else if (fixedStar >= 5) {
    bgColor = "#fb588e";
    textColor = "#ffffff";
  } else if (fixedStar >= 4.5) {
    bgColor = "#ff646c";
    textColor = "#ffffff";
  } else if (fixedStar >= 4) {
    bgColor = "#fe9267";
    textColor = "#ffffff";
  } else if (fixedStar >= 3.5) {
    bgColor = "#fcb764";
    textColor = "#ffffff";
  } else if (fixedStar >= 3) {
    bgColor = "#e4fa53";
    textColor = "#ffffff";
  } else if (fixedStar >= 2.5) {
    bgColor = "#7cfa53";
    textColor = "#ffffff";
  } else if (fixedStar >= 2) {
    bgColor = "#3fd6af";
    textColor = "#ffffff";
  } else if (fixedStar >= 1) {
    bgColor = "#4fd0f5";
    textColor = "#ffffff";
  } else {
    bgColor = "#469efc";
    textColor = "#ffffff";
  }

  return {textColor, bgColor};
}

function scrollToBottom() {
  const container = listContainer.value;
  if (container) {
    targetScroll.value = container.scrollHeight;
  }
}

watch(history, async () => {
  await nextTick();
  scrollToBottom();
}, {
  deep: true
});

const numberOfSlots = computed(() => {
  const container = listContainer.value;
  if (!container) {
    return 20;
  }
  return +(container.clientHeight / 120).toFixed(0) + 1
})

</script>

<template>
  <div v-if="debugMode">
    <div @click="addRandomRecord()">add one</div>
    <div>smooth:{{ smoothScroll }} Y:{{ y }} height:{{ listContainer?.clientHeight || 'none' }}</div>
    <div>{{ listContainer?.clientHeight }}</div>
  </div>
  <div
      ref="listContainer"
      class="flex"
      style="height: 95vh; overflow: hidden; flex-direction: column"
  >
    <TransitionGroup name="list-item" tag="div" class="list-container">
      <div
          v-for="index in numberOfSlots"
          class="record-container flex"
          :key="index - numberOfSlots"
      >
        <TrianglePlaceHolder/>
      </div>
      <div
          v-for="(record, index) in history"
          class="flex record-container"
          style="justify-content: start"
          :key="index"
      >
        <div style="width: 120px; height: 120px">
          <img class="song-bg" :src="record.background" alt="">
        </div>
        <div style="width: calc(400px - 120px);z-index: 1">
          <div class="flex title-container" style="width: 100%;">
            <div>
              <div class="title">
                <Maquette :speed="15" :text="record.beatmap.titleUnicode"/>
              </div>
              <div class="flex romaji text-secondary">
                <Maquette :speed="20" :text="`[${record.beatmap.id}]  ${record.beatmap.title}`"/>
              </div>
            </div>
            <div style="flex-grow: 1"></div>
            <div class="flex" style="flex-wrap: nowrap; overflow: hidden; align-items: center">
              <div class="flex" style="align-items: center">
                <div class="flex beatmap-version-container">
                  <div
                      :style="{border: `2px solid ${beatmapSRPalette(record.sr).bgColor}`}"
                      class="flex circle-outer"
                  >
                    <div
                        :style="{background: beatmapSRPalette(record.sr).bgColor}"
                        class="flex circle-inner"
                    ></div>
                  </div>
                  <span
                      style="font-size: 16px"
                      :style="{color: beatmapSRPalette(record.sr).textColor}"
                  >
                  {{ record.beatmap.stats.stars.total }}
                </span>
                  <span
                      style="font-size: 16px; margin-left: 10px; margin-right: 10px"
                      :style="{color: beatmapSRPalette(record.sr).textColor}"
                  >
                  {{ record.beatmap.version }}
                  </span>
                  <div style="flex-grow: 1"></div>
                </div>
                <div class="mods">
                  <img v-for="mod in record.play.mods.array" :src="`img/${modeAbbrToPic[mod.acronym]}`"
                       style="height: 20px; margin-top: 5px;" alt="">
                </div>
              </div>
            </div>
            <div class="flex result-container">
              <div class="rank">
                <img :src="`img/${record.play.rank.current}.svg`" alt=""/>
              </div>
              <div class="stat-text">{{ record.play.combo.max }}x</div>
              <div class="stat-text">{{ record.play.accuracy.toFixed(2) }}%</div>
              <div class="stat-text">
                <span style="color: red;font-weight: bolder;">×</span>
                <span>{{ record.play.hits["0"] }}</span>
              </div>
              <div class="stat-text">
                {{ record.play.pp.current.toFixed(0) }}pp
              </div>
            </div>
          </div>
        </div>
        <!--      <div class="flex tail-container">-->
        <!--        <div v-if="!record.finish" style="z-index: 3">-->
        <!--          {{ Math.round(record.playTime / record.totalLength * 100) }}%-->
        <!--        </div>-->
        <!--        <div style="z-index: 3">-->
        <!--          {{ Math.round(record.pp) }}pp-->
        <!--        </div>-->
        <!--        <div-->
        <!--            style="z-index: 2"-->
        <!--            :style="{background: `${rankPalette[record.rank]}`}"-->
        <!--            class="rank-bg-block">-->
        <!--        </div>-->
        <!--      </div>-->
        <div class="song-container-bg">
          <img class="record-bg" :src="record.background" alt="">
          <div
              :style="{width: `${record.beatmap.time.live / record.beatmap.time.lastObject * 100}%`}"
              style="height: 120px; backdrop-filter: brightness(200%)"
          ></div>
          </img>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.flex {
  display: flex;
  flex-direction: row;
}

.record-container {
  position: relative;
  border-radius: 7px;
  height: 120px;
  width: 400px;
  box-shadow: 0 0 20px 0 black;
}

.song-bg {
  height: 120px;
  width: 120px;
  position: absolute;
  border-radius: 5px 0 0 5px;
  aspect-ratio: 1;
  object-fit: cover;
  overflow: hidden;
}

.record-bg {
  height: 120px;
  width: 100%;
  top: 0;
  object-fit: cover;
  filter: blur(4px) brightness(30%);
  position: absolute;
  transform: scale(1.2);
  overflow: hidden;
}

.title-container {
  overflow: hidden;
  text-wrap: nowrap;
  color: white;
  flex-direction: column;
  justify-content: space-around;
  height: 100%;
}

.title {
  font-size: 1.5em;
  font-weight: bold;
  line-height: 1.4em;
  margin: 5px 0 0 5px;
}

.romaji {
  margin-left: 5px;
  margin-top: -3px;
}

.text-secondary {
  font-size: 18px;
  color: rgba(221, 221, 221);
}

.stat-text {
  font-size: 1em;
  /*
  color: rgba(221, 221, 221);
   */
  margin-left: 5px;
}

.song-container-bg {
  position: absolute;
  height: 120px;
  left: 120px;
  width: calc(400px - 120px);
  overflow: hidden;
  border-radius: 0 5px 5px 0;
}

.beatmap-version-container {
  height: 24px;
  border-radius: 12px;
  align-items: center;
  padding-right: 5px;
  background: rgba(111, 111, 111, 0.5);
}

.circle-outer {
  justify-content: center;
  align-items: center;
  height: 16px;
  width: 16px;
  border-radius: 100%;
  margin: 4px;
  box-shadow: 0 0 5px 1px #656565;
}

.circle-inner {
  height: 12px;
  width: 12px;
  border-radius: 100%;
  box-shadow: 0 0 5px 1px #656565;
}

.rank {
  margin: 2px 0 0 5px;
}

.mods > img {
  margin-left: -15px;
}

.mods > img:first-child {
  margin-left: 0;
}

/*noinspection CssUnusedSymbol*/
.list-wrapper {
  height: 100%;
  overflow-y: auto;
}

.list-container {
  display: flex;
  flex-direction: column;
}

/*noinspection CssUnusedSymbol*/
.list-item-enter-active,
.list-item-leave-active {
  transition: all 1s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}

/*noinspection CssUnusedSymbol*/
.list-item-enter-from {
  opacity: 0;
  transform: scale(0.6);
}

/*noinspection CssUnusedSymbol*/
.list-item-leave-to {
  opacity: 0;
  transform: scale(0.6);
}

/*noinspection CssUnusedSymbol*/
.list-item-move {
  transition: transform 0.4s ease;
}


.result-container {
  gap: 4px;
  margin-bottom: 3px;
}

/*
//.tail-container {
//  flex-direction: column;
//  align-items: center;
//  justify-content: center;
//  z-index: 2;
//  color: white;
//  width: 80px;
//  font-weight: bold;
//}

//.rank-bg-block {
//  position: absolute;
//  height: 120px;
//  width: 80px;
//  z-index: 0;
//  border-radius: 0 5px 5px 0;
//}
*/
</style>
