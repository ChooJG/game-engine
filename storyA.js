/**
 * ---------------------------------------------------
 * 이야기 1: 스쿨 라이프
 * ---------------------------------------------------
 * ★ 이 파일만 수정해서 이야기를 만드세요 ★
 * * [장면(Scene) 객체 속성]
 * - image: (필수) 배경 이미지 경로 (예: 'images/storyA/school_bg.jpg')
 * * - ★(NEW) character★: (선택) 캐릭터 이미지 경로 (예: 'images/storyA/yuna_smile.png')
 * - 이 장면에 캐릭터가 필요 없으면 이 속성을 비워두거나 null로 설정하세요.
 * - (예: character: 'images/storyA/yuna_surprised.png')
 * * - speaker: (선택) 화자 이름.
 * - text: (필수) 대화 내용
 * - next: (선택) 다음 장면 키
 * - choices: (선택) 선택지 목록
 * - (엔딩, 점수 관련 내용은 이전과 동일합니다)
 */
window.stories = window.stories || {};
window.stories.storyA = {
  // 1. 엔딩 분기 설정 (동일)
  endings: [
    // score: 2 -> 현재 점수가 2점 '이상'이면 'ending_good'
    { score: 2, scene: "ending_good" },

    // score: 1 -> 현재 점수가 1점 '이상' (그리고 2점 미만)이면 'ending_normal'
    { score: 1, scene: "ending_normal" },

    // score: 0 -> 현재 점수가 0점 '이상' (그리고 1점 미만)이면 'ending_bad'
    { score: 0, scene: "ending_bad" },
  ],

  // 2. 장면 목록 (★character 속성 추가됨)
  scenes: {
    start: {
      image: "images/storyA/school_bg.jpg", // 배경
      character: "images/storyA/yuna_normal.png", // 캐릭터 기본 표정
      speaker: "나",
      text: "새로운 학기가 시작됐다. 복도에서 누군가와 부딪혔다.",
      next: "scene2",
    },
    scene2: {
      image: "images/storyA/school_bg.jpg", // 배경 유지
      character: "images/storyA/yuna_surprised.png", // ★캐릭터 표정 변경★
      speaker: "???",
      text: "앗, 미안! 괜찮아?",
      next: "scene3_choice",
    },

    scene3_choice: {
      image: "images/storyA/school_bg.jpg",
      character: "images/storyA/yuna_concerned.png", // 걱정하는 표정
      speaker: "나",
      text: "...",
      choices: [
        { text: "괜찮아. 너는? (친절하게)", score: 1, next: "scene4_friendly" },
        { text: "앞 좀 보고 다녀. (차갑게)", score: -1, next: "scene4_cold" },
      ],
    },

    // 분기 1
    scene4_friendly: {
      image: "images/storyA/school_bg.jpg",
      character: "images/storyA/yuna_smile.png", // ★웃는 표정★
      speaker: "전학생",
      text: "다행이다! 난 오늘 전학 온 김제미라고 해. 잘 부탁해!",
      choices: [
        { text: "나도 잘 부탁해. (호감도 +1)", score: 1, next: "check_ending" },
        { text: "그래. (호감도 +0)", score: 0, next: "check_ending" },
      ],
    },
    // 분기 2
    scene4_cold: {
      image: "images/storyA/school_bg.jpg",
      character: "images/storyA/yuna_sad.png", // ★슬픈 표정★
      speaker: "전학생",
      text: "...미, 미안. 정말 조심할게.",
      next: "check_ending",
    },

    // --- 엔딩 장면들 ---
    ending_good: {
      image: "images/storyA/good_end_bg.jpg", // 엔딩 배경
      character: "images/storyA/yuna_happy.png", // 행복한 표정
      speaker: "나",
      text: "그렇게 김제미와의 인상적인 첫 만남이 시작되었다. (Good Ending)",
    },
    ending_normal: {
      image: "images/storyA/good_end_bg.jpg",
      character: "images/storyA/yuna_normal.png",
      speaker: "나",
      text: "그냥 그렇게 스쳐 지나가는 인연 중 하나가 되었다. (Normal Ending)",
    },
    ending_bad: {
      image: "images/storyA/bad_end_bg.jpg",
      character: null, // ★캐릭터 숨기기★
      speaker: "나",
      text: "첫인상을 완전히 망쳐버린 것 같다... (Bad Ending)",
    },
  },
};
