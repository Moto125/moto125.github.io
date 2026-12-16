'use client';
import { useEffect, useState } from 'react';

export type TopColors = {
  top: string;
  middle: string;
  bottom: string;
};

const Colors = {
  dawn: {
    top: '#3A386E',
    middle: '#9B82B8',
    bottom: '#F9DFB8',
  },
  morning: {
    top: '#3A8FB7',
    middle: '#89C3EB',
    bottom: '#D6ECF7',
  },
  afternoon: {
    top: '#1565C0',
    middle: '#42A5F5',
    bottom: '#BBDEFB',
  },
  dusk: {
    top: '#2B1E4A',
    middle: '#C84B59',
    bottom: '#F3722C',
  },
  night: {
    top: '#0B1026',
    middle: '#1A2A6C',
    bottom: '#334E8A',
  },
};

// 日の出、正午、日の入りの時間情報を定義
const timeColorsInfoList = {
  sunrise: {
    hour: 5,
    minute: 45,
  },
  noon: {
    hour: 12,
    minute: 0,
  },
  sunset: {
    hour: 17,
    minute: 45,
  },
};

export const useColorGradient = () => {
  // グラデーションカラー
  const [gradientColors, setGradientColors] = useState<TopColors | undefined>(undefined);
  // 色取得状態
  const [isColorsReady, setIsColorsReady] = useState(false);

  // 指定の時間に分を加算する関数
  const addMinuteToTime = (time: Date, minutes: number): Date => {
    return new Date(time.getTime() + minutes * 60 * 1000);
  };

  /**
   * 時間帯の進行度に応じて、グラデーションカラーを計算する関数
   * @param startColors - 開始カラー
   * @param endColors - 終了カラー
   * @param progress - 進行度（0.0〜1.0）
   * @return TopColors
   */
  const getColorsByProgress = (
    startColors: TopColors,
    endColors: TopColors | undefined,
    progress: number
  ): TopColors => {
    const interpolateColor = (startColor: string, endColor: string, progress: number): string => {
      const startRGB = startColor.match(/\w\w/g)?.map(c => parseInt(c, 16)) || [0, 0, 0];
      const endRGB = endColor.match(/\w\w/g)?.map(c => parseInt(c, 16)) || [0, 0, 0];
      const r = Math.round(startRGB[0] + (endRGB[0] - startRGB[0]) * progress);
      const g = Math.round(startRGB[1] + (endRGB[1] - startRGB[1]) * progress);
      const b = Math.round(startRGB[2] + (endRGB[2] - startRGB[2]) * progress);
      return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    };
    const topColor = endColors
      ? interpolateColor(startColors.top, endColors.top, progress)
      : startColors.top;
    const middleColor = endColors
      ? interpolateColor(startColors.middle, endColors.middle, progress)
      : startColors.middle;
    const bottomColor = endColors
      ? interpolateColor(startColors.bottom, endColors.bottom, progress)
      : startColors.bottom;

    return { top: topColor, middle: middleColor, bottom: bottomColor };
  };

  useEffect(() => {
    /**
     * トップのグラデーションカラーを生成する関数
     */
    const generateColors = async () => {
      const now = new Date();
      let colors:
        | {
            startColors: TopColors;
            endColors?: TopColors;
          }
        | undefined;
      let startTime: Date | undefined;
      let endTime: Date | undefined;

      const sunriseTime = new Date();
      sunriseTime.setHours(
        timeColorsInfoList.sunrise.hour,
        timeColorsInfoList.sunrise.minute,
        0,
        0
      );
      const sunsetTime = new Date();
      sunsetTime.setHours(timeColorsInfoList.sunset.hour, timeColorsInfoList.sunset.minute, 0, 0);
      const noonTime = new Date();
      noonTime.setHours(timeColorsInfoList.noon.hour, timeColorsInfoList.noon.minute, 0, 0);

      const nintyMinuteBeforeSunrise = addMinuteToTime(sunriseTime, -90);
      const nintyMinuteAfterSunrise = addMinuteToTime(sunriseTime, 90);
      const nintyMinuteBeforeSunset = addMinuteToTime(sunsetTime, -90);
      const nintyMinuteAfterSunset = addMinuteToTime(sunsetTime, 90);

      // 時間帯に応じたカラー情報を取得
      if (now < nintyMinuteBeforeSunrise) {
        colors = { startColors: Colors.night };
        startTime = new Date();
        startTime.setHours(0, 0, 0, 0);
        endTime = nintyMinuteBeforeSunrise;
      } else if (now >= nintyMinuteBeforeSunrise && now < sunriseTime) {
        colors = { startColors: Colors.night, endColors: Colors.dawn };
        startTime = nintyMinuteBeforeSunrise;
        endTime = sunriseTime;
      } else if (now >= sunriseTime && now < nintyMinuteAfterSunrise) {
        colors = { startColors: Colors.dawn, endColors: Colors.morning };
        startTime = sunriseTime;
        endTime = nintyMinuteAfterSunrise;
      } else if (now >= nintyMinuteAfterSunrise && now < noonTime) {
        colors = { startColors: Colors.morning, endColors: Colors.afternoon };
        startTime = nintyMinuteAfterSunrise;
        endTime = noonTime;
      } else if (now >= noonTime && now < nintyMinuteBeforeSunset) {
        colors = { startColors: Colors.afternoon };
        startTime = noonTime;
        endTime = nintyMinuteBeforeSunset;
      } else if (now >= nintyMinuteBeforeSunset && now < sunsetTime) {
        colors = { startColors: Colors.afternoon, endColors: Colors.dusk };
        startTime = nintyMinuteBeforeSunset;
        endTime = sunsetTime;
      } else if (now >= sunsetTime && now < nintyMinuteAfterSunset) {
        colors = { startColors: Colors.dusk, endColors: Colors.night };
        startTime = sunsetTime;
        endTime = nintyMinuteAfterSunset;
      } else if (now >= nintyMinuteAfterSunset) {
        colors = { startColors: Colors.night };
        startTime = nintyMinuteAfterSunset;
        endTime = new Date();
        endTime.setHours(23, 59, 59, 999);
      }

      if (!colors || !startTime || !endTime) {
        return undefined;
      }

      // 進行度を計算
      const deltaTime = endTime.getTime() - startTime.getTime();
      const elapsedTime = now.getTime() - startTime.getTime();
      const progress = Math.min(Math.max(elapsedTime / deltaTime, 0), 1);

      // NOTE: ここでほしいのは、進行度、開始カラー、終了カラー
      const gradientColors = getColorsByProgress(colors.startColors, colors.endColors, progress);
      await setGradientColors(gradientColors);
      setIsColorsReady(true);
    };

    generateColors(); // 初回のカラー生成
    // const interval = setInterval(generateColors, 600000); // 1分ごとにカラーを更新
    // return () => clearInterval(interval); // クリーンアップ
  }, []);

  return {
    gradientColors,
    isColorsReady,
  };
};
