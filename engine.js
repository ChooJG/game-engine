/**
 * ---------------------------------------------------
 * 게임 엔진 (Game Engine)
 * ---------------------------------------------------
 * ★ 이 파일은 수정하지 마세요 ★
 */
document.addEventListener("DOMContentLoaded", () => {
  // 0. 스토리 데이터 저장소 (동일)
  window.stories = window.stories || {};

  // 1. HTML 요소 가져오기 (★수정됨)
  const startScreen = document.getElementById("start-screen");
  const gameContainer = document.getElementById("game-container");
  const dialogueBox = document.getElementById("dialogue-box");
  const speakerName = document.getElementById("speaker-name");
  const dialogueText = document.getElementById("dialogue-text");
  const choicesContainer = document.getElementById("choices-container");
  const storyChoiceButtons = document.querySelectorAll(".story-choices button");

  // (NEW) 새롭게 추가된 요소
  const backgroundLayer = document.getElementById("background-layer");
  const characterImage = document.getElementById("character-image");

  // 2. 게임 상태 변수 (동일)
  let currentStoryData = null;
  let currentSceneKey = null;
  let currentScore = 0;

  /**
   * 게임 시작 함수 (동일)
   */
  function startGame(storyKey) {
    currentStoryData = window.stories[storyKey];
    if (!currentStoryData) {
      console.error(`'${storyKey}' 스토리를 찾을 수 없습니다.`);
      return;
    }

    currentScore = 0;
    currentSceneKey = "start";

    startScreen.classList.add("hidden");
    gameContainer.classList.remove("hidden");
    startScreen.style.opacity = 0;
    gameContainer.style.opacity = 1;
    gameContainer.style.display = "block";

    displayScene(currentSceneKey);
  }

  /**
   * 장면 표시 함수 (★수정됨)
   */
  function displayScene(key) {
    currentSceneKey = key;
    const scene = currentStoryData.scenes[key];

    if (!scene) {
      console.error(`'${key}' 장면을 찾을 수 없습니다. 게임을 종료합니다.`);
      showStartScreen();
      return;
    }

    // 1. (수정) 배경 이미지 변경
    // gameContainer가 아닌 backgroundLayer의 이미지를 변경
    backgroundLayer.style.backgroundImage = `url(${scene.image})`;

    // 2. (NEW) 캐릭터 이미지 변경
    if (scene.character) {
      // 새 이미지 경로를 설정하고 'hidden' 클래스를 제거
      characterImage.src = scene.character;
      characterImage.classList.remove("hidden");
    } else {
      // character 속성이 없거나 null이면 캐릭터를 숨김
      characterImage.classList.add("hidden");
    }

    // 3. 화자 및 대사 표시 (동일)
    speakerName.innerText = scene.speaker || "";
    dialogueText.innerText = scene.text;

    // 4. 이전 선택지 제거 (동일)
    choicesContainer.innerHTML = "";

    // 5. 새 선택지 표시 (동일)
    if (scene.choices) {
      gameContainer.style.cursor = "default";
      scene.choices.forEach((choice) => {
        const button = document.createElement("button");
        button.innerText = choice.text;
        button.addEventListener("click", (e) => {
          e.stopPropagation();
          handleChoice(choice);
        });
        choicesContainer.appendChild(button);
      });
    } else {
      gameContainer.style.cursor = "pointer";
    }
  }

  /**
   * 선택지 처리 함수 (동일)
   */
  function handleChoice(choice) {
    if (typeof choice.score === "number") {
      currentScore += choice.score;
      console.log(`점수 획득: ${choice.score} / 총 점수: ${currentScore}`);
    }

    const nextKey = choice.next;
    if (nextKey === "check_ending") {
      triggerEndingCheck();
    } else {
      displayScene(nextKey);
    }
  }

  /**
   * 엔딩 분기 처리 함수 (동일)
   */
  function triggerEndingCheck() {
    const endings = currentStoryData.endings;
    if (!endings || endings.length === 0) {
      console.error("엔딩 정보가 없습니다. 시작 화면으로 돌아갑니다.");
      showStartScreen();
      return;
    }

    const sortedEndings = endings.sort((a, b) => b.score - a.score);

    let finalEndingScene = null;
    for (const ending of sortedEndings) {
      if (currentScore >= ending.score) {
        finalEndingScene = ending.scene;
        break;
      }
    }

    if (finalEndingScene) {
      displayScene(finalEndingScene);
    } else {
      console.error("조건에 맞는 엔딩을 찾지 못했습니다.");
      showStartScreen();
    }
  }

  /**
   * 시작 화면으로 돌아가기 (동일)
   */
  function showStartScreen() {
    setTimeout(() => {
      gameContainer.classList.add("hidden");
      startScreen.classList.remove("hidden");
      gameContainer.style.opacity = 0;
      startScreen.style.opacity = 1;
      startScreen.style.display = "flex";

      currentStoryData = null;
      currentSceneKey = null;
      currentScore = 0;

      // (NEW) 게임 종료 시 캐릭터 이미지 숨김
      characterImage.classList.add("hidden");
    }, 1500);
  }

  // 5. 이벤트 리스너 연결 (동일)

  // 5-1. 시작 화면 버튼 (동일)
  storyChoiceButtons.forEach((button) => {
    const storyKey = button.getAttribute("data-story-key");
    if (window.stories[storyKey]) {
      button.addEventListener("click", () => startGame(storyKey));
    } else {
      button.disabled = true;
      button.innerText += " (데이터 없음)";
    }
  });

  // 5-2. 게임 화면 클릭 (동일)
  gameContainer.addEventListener("click", () => {
    if (!currentStoryData || !currentSceneKey) return;

    const scene = currentStoryData.scenes[currentSceneKey];

    if (!scene.choices && scene.next) {
      if (scene.next === "check_ending") {
        triggerEndingCheck();
      } else {
        displayScene(scene.next);
      }
    } else if (!scene.choices && !scene.next) {
      showStartScreen();
    }
  });
});
