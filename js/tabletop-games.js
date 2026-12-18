/* Pure 2-3 Player Tabletop & Team Game Engines (Browser + Node compatible) */

(function (globalScope) {
  "use strict";

  const STOL_SEATS = [
    { idx: 0, sym: "X", nom: "Koʻk", color: "#2f7bff", rgb: "47 123 255", cls: "s0" },
    { idx: 1, sym: "O", nom: "Qizil", color: "#ff2d55", rgb: "255 45 85", cls: "s1" },
    { idx: 2, sym: "△", nom: "Yashil", color: "#00e676", rgb: "0 230 118", cls: "s2" },
  ];

  const STOL_GAMES = [
    {
      id: "xo",
      nom: "X-Nolik (X · O · △)",
      qisqa: "Klassik, Cheksiz ∞ va 5×5",
      desc: "2 kishilik 3×3 yoki 3 kishilik 4×4 doskada ketma-ket belgi tering. Cheksiz rejimda eng eski belgi yoʻqolib, durrang boʻlmaydi!",
      qoida: "Navbat bilan katakka belgi qoʻying. 2 kishilikda X va O (3×3), 3 kishilikda X, O va △ (4×4, 3 ta ketma-ket) yutadi. Cheksiz rejimda har oʻyinchida koʻpi bilan 3 ta belgi turadi.",
      color: "#2f7bff",
      variants: [
        { id: "classic", nom: "Klassik", nom2: "Klassik (3×3)", nom3: "Klassik (4×4)" },
        { id: "infinity", nom: "Cheksiz ∞", nom2: "Cheksiz ∞ (3×3)", nom3: "Cheksiz ∞ (4×4)" },
        { id: "big", nom: "Katta 5×5", nom2: "5×5 (4 qator)", nom3: "5×5 (3 qator)" },
      ],
    },
    {
      id: "tortqator",
      nom: "Toʻrt qator",
      qisqa: "Tushuvchi toshlar · 2–3 kishi",
      desc: "Ustun tanlab tosh tashlang — tosh pastga tushadi. Gorizontal, vertikal yoki diagonal ketma-ket qator tuzgan yutadi!",
      qoida: "Yuqoridan ustunni bosing, tosh boʻsh eng pastki katakka tushadi. 2 kishida 7×6, 3 kishida 8×6 doska (4 ta ketma-ket). Tezkor rejimda 3 kishi 3 ta ketma-ketda yutadi.",
      color: "#ff2d55",
      variants: [
        { id: "standard", nom: "Standart", nom2: "Standart (7×6)", nom3: "Standart (8×6)" },
        { id: "fast", nom: "Tezkor", nom2: "Tezkor (6×5)", nom3: "Tezkor (7×6 · 3 qator)" },
      ],
    },
    {
      id: "kataklar",
      nom: "Nuqta va Katak",
      qisqa: "Chiziq chizib katak yoping",
      desc: "Nuqtalarni chiziq bilan tutashtiring. Katakning 4-tomonini yopgan oʻyinchi +1 ochko va yana yurish huquqini oladi!",
      qoida: "Har yurishda bitta chiziq qoʻying. Katakni yopsangiz ochko sizniki va navbat yana sizda qoladi! Barcha kataklar yopilgach eng koʻp ochko yiqqan gʻolib.",
      color: "#00c2ff",
      variants: [
        { id: "small", nom: "3×3 katak" },
        { id: "medium", nom: "4×4 katak" },
        { id: "large", nom: "5×5 katak" },
      ],
    },
    {
      id: "sos",
      nom: "S-O-S Oʻyini",
      qisqa: "S yoki O qoʻyib soʻz tuzing",
      desc: "Har yurishda S yoki O harfini tanlab joylashtiring. S-O-S tuzgan oʻyinchi ochko olib, navbatni saqlab qoladi!",
      qoida: "Boʻsh katakka S yoki O qoʻying. Gorizontal, vertikal yoki diagonal S-O-S chizigʻi hosil boʻlsa, har bir chiziq uchun +1 ochko va qoʻshimcha yurish beriladi.",
      color: "#ffc400",
      variants: [
        { id: "5x5", nom: "5×5 · Tezkor" },
        { id: "6x6", nom: "6×6 · Katta" },
      ],
    },
    {
      id: "zanjir",
      nom: "Zanjir Reaksiya",
      qisqa: "Zarrachalar portlab rang oladi",
      desc: "Kataklarga zarracha qoʻying. Chegaraga yetganda portlab qoʻshni kataklarga yoyiladi va raqib toshlarini siznikiga aylantiradi!",
      qoida: "Burchak 2 da, chet 3 da, oʻrta katak 4 da portlaydi. Boʻsh yoki oʻz katagingizga qoʻying. Hamma oʻynagach kimning zarrachasi qolmasa chiqib ketadi — oxirgi qolgan yutadi!",
      color: "#9b5de5",
      variants: [
        { id: "5x5", nom: "5×5 · Tezkor" },
        { id: "6x6", nom: "6×6 · Standart" },
      ],
    },
    {
      id: "xotira",
      nom: "Xotira Jangi",
      qisqa: "Juftini topib ketma-ket yuring",
      desc: "Kartalarni navbat bilan oching. Bir xil juftlikni topgan oʻyinchi +1 ochko olib yana yuradi!",
      qoida: "Har navbatda 2 ta yopiq karta oching. Juft chiqsa sizniki boʻladi va navbat sizda qoladi. Mos kelmasa kartalar yopilib navbat keyingisiga oʻtadi.",
      color: "#00e676",
      variants: [
        { id: "4x4", nom: "4×4 · 8 juft" },
        { id: "5x4", nom: "5×4 · 10 juft" },
      ],
    },
  ];

  function clampPlayers(n) {
    return Number(n) === 3 ? 3 : 2;
  }

  function nextSeat(turn, playerCount) {
    return (turn + 1) % playerCount;
  }

  function pickRand(arr, rng) {
    const r = rng || Math.random;
    return arr[Math.floor(r() * arr.length)];
  }

  function shuffleWith(arr, rng) {
    const r = rng || Math.random;
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function computePointOutcome(points) {
    const maxPts = Math.max(...points);
    const winners = [];
    for (let i = 0; i < points.length; i++) {
      if (points[i] === maxPts) winners.push(i);
    }
    return {
      winners,
      status: winners.length === 1 ? "win" : "draw",
      winner: winners.length === 1 ? winners[0] : -1,
    };
  }

  /* =========================================================
     1. X-NOLIK (xo): classic, infinity, big (2-3 players)
     ========================================================= */
  const XO_DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]];

  function xoConfig(playerCount, variant) {
    const p = clampPlayers(playerCount);
    if (variant === "big") {
      return { size: 5, winLen: p === 3 ? 3 : 4, maxMarks: 0 };
    }
    if (variant === "infinity") {
      return { size: p === 3 ? 4 : 3, winLen: 3, maxMarks: 3 };
    }
    return { size: p === 3 ? 4 : 3, winLen: 3, maxMarks: 0 };
  }

  function xoFindWinLine(board, size, winLen, player, fromIdx) {
    const r0 = Math.floor(fromIdx / size);
    const c0 = fromIdx % size;
    for (const [dr, dc] of XO_DIRS) {
      const cells = [fromIdx];
      for (let step = 1; step < winLen; step++) {
        const rr = r0 + dr * step;
        const cc = c0 + dc * step;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) break;
        const idx = rr * size + cc;
        if (board[idx] !== player) break;
        cells.push(idx);
      }
      for (let step = 1; step < winLen; step++) {
        const rr = r0 - dr * step;
        const cc = c0 - dc * step;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) break;
        const idx = rr * size + cc;
        if (board[idx] !== player) break;
        cells.unshift(idx);
      }
      if (cells.length >= winLen) return cells.slice(0, winLen);
    }
    return null;
  }

  function xoScanAnyWin(board, size, winLen) {
    for (let i = 0; i < board.length; i++) {
      if (board[i] === -1) continue;
      const line = xoFindWinLine(board, size, winLen, board[i], i);
      if (line) return { winner: board[i], winLine: line };
    }
    return null;
  }

  function xoExpiringCell(state) {
    if (!state || !state.maxMarks || state.status !== "playing") return -1;
    const q = state.queues?.[state.turn] || [];
    return q.length >= state.maxMarks ? q[0] : -1;
  }

  function xoMinimax(board, turn, depth, maxTurn, alpha, beta) {
    const won = xoScanAnyWin(board, 3, 3);
    if (won) {
      return won.winner === maxTurn ? 10 - depth : depth - 10;
    }
    const empties = [];
    for (let i = 0; i < 9; i++) if (board[i] === -1) empties.push(i);
    if (empties.length === 0) return 0;

    let best = turn === maxTurn ? -999 : 999;
    for (const idx of empties) {
      board[idx] = turn;
      const val = xoMinimax(board, 1 - turn, depth + 1, maxTurn, alpha, beta);
      board[idx] = -1;
      if (turn === maxTurn) {
        if (val > best) best = val;
        if (best > alpha) alpha = best;
      } else {
        if (val < best) best = val;
        if (best < beta) beta = best;
      }
      if (beta <= alpha) break;
    }
    return best;
  }

  function xoHeuristicScore(state, idx, player) {
    const { size, winLen, board } = state;
    const sim = [...board];
    const q = state.maxMarks && state.queues[player].length >= state.maxMarks ? state.queues[player][0] : -1;
    if (q !== -1) sim[q] = -1;
    sim[idx] = player;

    const r = Math.floor(idx / size);
    const c = idx % size;
    const center = (size - 1) / 2;
    let score = 10 - (Math.abs(r - center) + Math.abs(c - center)) * 2;
    for (const [dr, dc] of XO_DIRS) {
      for (let offset = -(winLen - 1); offset <= 0; offset++) {
        let own = 0;
        let opp = 0;
        let valid = true;
        for (let k = 0; k < winLen; k++) {
          const rr = r + dr * (offset + k);
          const cc = c + dc * (offset + k);
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) { valid = false; break; }
          const cell = sim[rr * size + cc];
          if (cell === player) own++;
          else if (cell !== -1) opp++;
        }
        if (!valid) continue;
        if (opp === 0) score += own * own * 8;
        if (own === 1 && opp === winLen - 1) score += 22;
      }
    }
    return score;
  }

  const xoEngine = {
    createState({ playerCount = 2, variant = "classic", startTurn = 0 } = {}) {
      const p = clampPlayers(playerCount);
      const cfg = xoConfig(p, variant);
      return {
        gameId: "xo",
        variant,
        playerCount: p,
        size: cfg.size,
        winLen: cfg.winLen,
        maxMarks: cfg.maxMarks,
        board: Array(cfg.size * cfg.size).fill(-1),
        queues: Array.from({ length: p }, () => []),
        startTurn: startTurn % p,
        turn: startTurn % p,
        status: "playing",
        winner: -1,
        winLine: [],
        lastMove: -1,
        removedMove: -1,
      };
    },
    applyMove(state, idx) {
      if (state.status !== "playing") return { ok: false, error: "Oʻyin tugagan" };
      const cell = Number(idx);
      if (!Number.isInteger(cell) || cell < 0 || cell >= state.board.length) {
        return { ok: false, error: "Notoʻgʻri katak" };
      }
      if (state.board[cell] !== -1) return { ok: false, error: "Bu katak band" };

      const board = [...state.board];
      const queues = state.queues.map((q) => [...q]);
      const p = state.turn;
      let removedMove = -1;

      if (state.maxMarks > 0) {
        if (queues[p].length >= state.maxMarks) {
          removedMove = queues[p].shift();
          board[removedMove] = -1;
        }
        queues[p].push(cell);
      }
      board[cell] = p;

      const winLine = xoFindWinLine(board, state.size, state.winLen, p, cell);
      if (winLine) {
        return {
          ok: true,
          state: {
            ...state,
            board,
            queues,
            status: "win",
            winner: p,
            winLine,
            lastMove: cell,
            removedMove,
          },
        };
      }

      const isFull = state.maxMarks === 0 && board.every((v) => v !== -1);
      if (isFull) {
        return {
          ok: true,
          state: {
            ...state,
            board,
            queues,
            status: "draw",
            winner: -1,
            winLine: [],
            lastMove: cell,
            removedMove,
          },
        };
      }

      return {
        ok: true,
        state: {
          ...state,
          board,
          queues,
          turn: nextSeat(p, state.playerCount),
          lastMove: cell,
          removedMove,
        },
      };
    },
    aiMove(state, rng) {
      if (state.status !== "playing") return null;
      const empties = [];
      for (let i = 0; i < state.board.length; i++) if (state.board[i] === -1) empties.push(i);
      if (!empties.length) return null;

      // 1. Immediate win for current bot
      for (const idx of empties) {
        const res = xoEngine.applyMove(state, idx);
        if (res.ok && res.state.status === "win" && res.state.winner === state.turn) return idx;
      }

      // 2. Block opponents in turn priority order
      for (let off = 1; off < state.playerCount; off++) {
        const opp = (state.turn + off) % state.playerCount;
        const simOppState = { ...state, turn: opp };
        for (const idx of empties) {
          const res = xoEngine.applyMove(simOppState, idx);
          if (res.ok && res.state.status === "win" && res.state.winner === opp) return idx;
        }
      }

      // 3. Exact minimax on 2-player 3x3 classic
      if (state.playerCount === 2 && state.size === 3 && state.maxMarks === 0) {
        if (empties.length === 9) return pickRand([0, 2, 4, 6, 8], rng);
        let bestVal = -999;
        let bestMoves = [];
        for (const idx of empties) {
          const b = [...state.board];
          b[idx] = state.turn;
          const v = xoMinimax(b, 1 - state.turn, 0, state.turn, -999, 999);
          if (v > bestVal) { bestVal = v; bestMoves = [idx]; }
          else if (v === bestVal) bestMoves.push(idx);
        }
        return pickRand(bestMoves, rng);
      }

      // 4. Heuristic evaluation for 4x4, 5x5, infinity
      let bestScore = -9999;
      let bestMoves = [];
      for (const idx of empties) {
        const sc = xoHeuristicScore(state, idx, state.turn);
        if (sc > bestScore) { bestScore = sc; bestMoves = [idx]; }
        else if (sc === bestScore) bestMoves.push(idx);
      }
      return pickRand(bestMoves, rng);
    },
  };

  /* =========================================================
     2. TO'RT QATOR (tortqator / Connect 4)
     ========================================================= */
  function c4Config(playerCount, variant) {
    const p = clampPlayers(playerCount);
    if (variant === "fast") {
      return p === 3 ? { cols: 7, rows: 6, winLen: 3 } : { cols: 6, rows: 5, winLen: 4 };
    }
    return p === 3 ? { cols: 8, rows: 6, winLen: 4 } : { cols: 7, rows: 6, winLen: 4 };
  }

  function c4FindDropRow(grid, cols, rows, col) {
    for (let r = rows - 1; r >= 0; r--) {
      if (grid[r * cols + col] === -1) return r;
    }
    return -1;
  }

  function c4CheckWin(grid, cols, rows, winLen, player, dropR, dropC) {
    for (const [dr, dc] of XO_DIRS) {
      const cells = [[dropR, dropC]];
      for (let s = 1; s < winLen; s++) {
        const rr = dropR + dr * s;
        const cc = dropC + dc * s;
        if (rr < 0 || rr >= rows || cc < 0 || cc >= cols) break;
        if (grid[rr * cols + cc] !== player) break;
        cells.push([rr, cc]);
      }
      for (let s = 1; s < winLen; s++) {
        const rr = dropR - dr * s;
        const cc = dropC - dc * s;
        if (rr < 0 || rr >= rows || cc < 0 || cc >= cols) break;
        if (grid[rr * cols + cc] !== player) break;
        cells.unshift([rr, cc]);
      }
      if (cells.length >= winLen) return cells.map(([r, c]) => r * cols + c);
    }
    return null;
  }

  const c4Engine = {
    createState({ playerCount = 2, variant = "standard", startTurn = 0 } = {}) {
      const p = clampPlayers(playerCount);
      const cfg = c4Config(p, variant);
      return {
        gameId: "tortqator",
        variant,
        playerCount: p,
        cols: cfg.cols,
        rows: cfg.rows,
        winLen: cfg.winLen,
        grid: Array(cfg.cols * cfg.rows).fill(-1),
        startTurn: startTurn % p,
        turn: startTurn % p,
        status: "playing",
        winner: -1,
        winCells: [],
        lastMove: null,
      };
    },
    applyMove(state, colArg) {
      if (state.status !== "playing") return { ok: false, error: "Oʻyin tugagan" };
      const col = Number(colArg);
      if (!Number.isInteger(col) || col < 0 || col >= state.cols) {
        return { ok: false, error: "Notoʻgʻri ustun" };
      }
      const row = c4FindDropRow(state.grid, state.cols, state.rows, col);
      if (row === -1) return { ok: false, error: "Bu ustun toʻlgan" };

      const grid = [...state.grid];
      const p = state.turn;
      const idx = row * state.cols + col;
      grid[idx] = p;

      const winCells = c4CheckWin(grid, state.cols, state.rows, state.winLen, p, row, col);
      if (winCells) {
        return {
          ok: true,
          state: {
            ...state,
            grid,
            status: "win",
            winner: p,
            winCells,
            lastMove: { col, row, idx, player: p },
          },
        };
      }

      let isFull = true;
      for (let c = 0; c < state.cols; c++) {
        if (grid[c] === -1) { isFull = false; break; }
      }
      if (isFull) {
        return {
          ok: true,
          state: {
            ...state,
            grid,
            status: "draw",
            winner: -1,
            winCells: [],
            lastMove: { col, row, idx, player: p },
          },
        };
      }

      return {
        ok: true,
        state: {
          ...state,
          grid,
          turn: nextSeat(p, state.playerCount),
          lastMove: { col, row, idx, player: p },
        },
      };
    },
    aiMove(state, rng) {
      if (state.status !== "playing") return null;
      const legalCols = [];
      for (let c = 0; c < state.cols; c++) {
        if (state.grid[c] === -1) legalCols.push(c);
      }
      if (!legalCols.length) return null;

      for (const c of legalCols) {
        const res = c4Engine.applyMove(state, c);
        if (res.ok && res.state.status === "win") return c;
      }

      for (let off = 1; off < state.playerCount; off++) {
        const opp = (state.turn + off) % state.playerCount;
        const simOpp = { ...state, turn: opp };
        for (const c of legalCols) {
          const res = c4Engine.applyMove(simOpp, c);
          if (res.ok && res.state.status === "win") return c;
        }
      }

      const center = (state.cols - 1) / 2;
      let bestScore = -9999;
      let bestCols = [];
      for (const c of legalCols) {
        const after = c4Engine.applyMove(state, c).state;
        let sc = 12 - Math.abs(c - center) * 3;
        // Avoid setting up an immediate win directly above
        for (let off = 1; off < state.playerCount; off++) {
          const opp = (state.turn + off) % state.playerCount;
          const simOpp = { ...after, turn: opp };
          const oppRes = c4Engine.applyMove(simOpp, c);
          if (oppRes.ok && oppRes.state.status === "win") sc -= 120;
        }
        if (sc > bestScore) { bestScore = sc; bestCols = [c]; }
        else if (sc === bestScore) bestCols.push(c);
      }
      return pickRand(bestCols, rng);
    },
  };

  /* =========================================================
     3. NUQTA VA KATAK (kataklar / Dots & Boxes)
     ========================================================= */
  function dotsSize(variant) {
    if (variant === "small") return 3;
    if (variant === "large") return 5;
    return 4;
  }

  function boxEdgesCount(hEdges, vEdges, n, r, c) {
    let count = 0;
    if (hEdges[r * n + c] !== -1) count++;
    if (hEdges[(r + 1) * n + c] !== -1) count++;
    if (vEdges[r * (n + 1) + c] !== -1) count++;
    if (vEdges[r * (n + 1) + c + 1] !== -1) count++;
    return count;
  }

  function adjacentBoxesForEdge(n, dir, idx) {
    const out = [];
    if (dir === "h") {
      const r = Math.floor(idx / n);
      const c = idx % n;
      if (r > 0) out.push([r - 1, c]);
      if (r < n) out.push([r, c]);
    } else {
      const r = Math.floor(idx / (n + 1));
      const c = idx % (n + 1);
      if (c > 0) out.push([r, c - 1]);
      if (c < n) out.push([r, c]);
    }
    return out;
  }

  const kataklarEngine = {
    createState({ playerCount = 2, variant = "medium", startTurn = 0 } = {}) {
      const p = clampPlayers(playerCount);
      const n = dotsSize(variant);
      return {
        gameId: "kataklar",
        variant,
        playerCount: p,
        n,
        hEdges: Array((n + 1) * n).fill(-1),
        vEdges: Array(n * (n + 1)).fill(-1),
        boxes: Array(n * n).fill(-1),
        points: Array(p).fill(0),
        startTurn: startTurn % p,
        turn: startTurn % p,
        status: "playing",
        winner: -1,
        winners: [],
        lastEdge: null,
        extraTurn: false,
      };
    },
    applyMove(state, move) {
      if (state.status !== "playing") return { ok: false, error: "Oʻyin tugagan" };
      const dir = move?.dir;
      const idx = Number(move?.idx);
      if (dir !== "h" && dir !== "v") return { ok: false, error: "Notoʻgʻri yoʻnalish" };
      const edgesLen = dir === "h" ? state.hEdges.length : state.vEdges.length;
      if (!Number.isInteger(idx) || idx < 0 || idx >= edgesLen) {
        return { ok: false, error: "Notoʻgʻri chiziq" };
      }
      const targetArr = dir === "h" ? state.hEdges : state.vEdges;
      if (targetArr[idx] !== -1) return { ok: false, error: "Bu chiziq allaqachon chizilgan" };

      const hEdges = [...state.hEdges];
      const vEdges = [...state.vEdges];
      const boxes = [...state.boxes];
      const points = [...state.points];
      const p = state.turn;

      if (dir === "h") hEdges[idx] = p;
      else vEdges[idx] = p;

      let gained = 0;
      for (const [br, bc] of adjacentBoxesForEdge(state.n, dir, idx)) {
        const bIdx = br * state.n + bc;
        if (boxes[bIdx] === -1 && boxEdgesCount(hEdges, vEdges, state.n, br, bc) === 4) {
          boxes[bIdx] = p;
          points[p] += 1;
          gained += 1;
        }
      }

      const done = boxes.every((b) => b !== -1);
      if (done) {
        const outcome = computePointOutcome(points);
        return {
          ok: true,
          state: {
            ...state,
            hEdges,
            vEdges,
            boxes,
            points,
            status: outcome.status,
            winner: outcome.winner,
            winners: outcome.winners,
            lastEdge: { dir, idx, player: p },
            extraTurn: false,
          },
        };
      }

      return {
        ok: true,
        state: {
          ...state,
          hEdges,
          vEdges,
          boxes,
          points,
          turn: gained > 0 ? p : nextSeat(p, state.playerCount),
          lastEdge: { dir, idx, player: p },
          extraTurn: gained > 0,
        },
      };
    },
    aiMove(state, rng) {
      if (state.status !== "playing") return null;
      const all = [];
      for (let i = 0; i < state.hEdges.length; i++) if (state.hEdges[i] === -1) all.push({ dir: "h", idx: i });
      for (let i = 0; i < state.vEdges.length; i++) if (state.vEdges[i] === -1) all.push({ dir: "v", idx: i });
      if (!all.length) return null;

      // 1. Capture any box with 3 sides drawn
      const capturing = [];
      const safe = [];
      for (const mv of all) {
        const adj = adjacentBoxesForEdge(state.n, mv.dir, mv.idx);
        let maxSides = 0;
        let completes = 0;
        for (const [br, bc] of adj) {
          const cnt = boxEdgesCount(state.hEdges, state.vEdges, state.n, br, bc);
          if (cnt === 3) completes++;
          if (cnt > maxSides) maxSides = cnt;
        }
        if (completes > 0) capturing.push({ mv, completes });
        else if (maxSides < 2) safe.push(mv);
      }

      if (capturing.length) {
        capturing.sort((a, b) => b.completes - a.completes);
        const top = capturing[0].completes;
        return pickRand(capturing.filter((x) => x.completes === top).map((x) => x.mv), rng);
      }
      if (safe.length) return pickRand(safe, rng);
      return pickRand(all, rng);
    },
  };

  /* =========================================================
     4. S-O-S O'YINI (sos)
     ========================================================= */
  function sosSize(variant) {
    return variant === "6x6" ? 6 : 5;
  }

  function sosFindNewLines(board, size, idx, letter) {
    const r = Math.floor(idx / size);
    const c = idx % size;
    const found = [];
    if (letter === "O") {
      for (const [dr, dc] of XO_DIRS) {
        const r1 = r - dr, c1 = c - dc;
        const r2 = r + dr, c2 = c + dc;
        if (r1 < 0 || r1 >= size || c1 < 0 || c1 >= size) continue;
        if (r2 < 0 || r2 >= size || c2 < 0 || c2 >= size) continue;
        const i1 = r1 * size + c1;
        const i2 = r2 * size + c2;
        if (board[i1] === "S" && board[i2] === "S") found.push([i1, idx, i2]);
      }
    } else if (letter === "S") {
      const dirs8 = [
        [0, 1], [0, -1], [1, 0], [-1, 0],
        [1, 1], [-1, -1], [1, -1], [-1, 1],
      ];
      for (const [dr, dc] of dirs8) {
        const rm = r + dr, cm = c + dc;
        const re = r + 2 * dr, ce = c + 2 * dc;
        if (re < 0 || re >= size || ce < 0 || ce >= size) continue;
        const im = rm * size + cm;
        const ie = re * size + ce;
        if (board[im] === "O" && board[ie] === "S") found.push([idx, im, ie]);
      }
    }
    return found;
  }

  const sosEngine = {
    createState({ playerCount = 2, variant = "5x5", startTurn = 0 } = {}) {
      const p = clampPlayers(playerCount);
      const size = sosSize(variant);
      return {
        gameId: "sos",
        variant,
        playerCount: p,
        size,
        board: Array(size * size).fill(""),
        owner: Array(size * size).fill(-1),
        lines: [],
        points: Array(p).fill(0),
        startTurn: startTurn % p,
        turn: startTurn % p,
        status: "playing",
        winner: -1,
        winners: [],
        lastMove: -1,
        extraTurn: false,
      };
    },
    applyMove(state, move) {
      if (state.status !== "playing") return { ok: false, error: "Oʻyin tugagan" };
      const idx = Number(move?.idx);
      const letter = move?.letter === "O" ? "O" : move?.letter === "S" ? "S" : "";
      if (!letter || !Number.isInteger(idx) || idx < 0 || idx >= state.board.length) {
        return { ok: false, error: "Notoʻgʻri yurish" };
      }
      if (state.board[idx] !== "") return { ok: false, error: "Bu katak band" };

      const board = [...state.board];
      const owner = [...state.owner];
      const points = [...state.points];
      const p = state.turn;
      board[idx] = letter;
      owner[idx] = p;

      const created = sosFindNewLines(board, state.size, idx, letter);
      const lines = [...state.lines, ...created.map((cells) => ({ cells, player: p }))];
      if (created.length) points[p] += created.length;

      const done = board.every((v) => v !== "");
      if (done) {
        const outcome = computePointOutcome(points);
        return {
          ok: true,
          state: {
            ...state,
            board,
            owner,
            lines,
            points,
            status: outcome.status,
            winner: outcome.winner,
            winners: outcome.winners,
            lastMove: idx,
            extraTurn: false,
          },
        };
      }

      return {
        ok: true,
        state: {
          ...state,
          board,
          owner,
          lines,
          points,
          turn: created.length > 0 ? p : nextSeat(p, state.playerCount),
          lastMove: idx,
          extraTurn: created.length > 0,
        },
      };
    },
    aiMove(state, rng) {
      if (state.status !== "playing") return null;
      const empties = [];
      for (let i = 0; i < state.board.length; i++) if (state.board[i] === "") empties.push(i);
      if (!empties.length) return null;

      let bestGain = 0;
      let scoringMoves = [];
      for (const idx of empties) {
        for (const letter of ["S", "O"]) {
          const b = [...state.board];
          b[idx] = letter;
          const cnt = sosFindNewLines(b, state.size, idx, letter).length;
          if (cnt > bestGain) { bestGain = cnt; scoringMoves = [{ idx, letter }]; }
          else if (cnt > 0 && cnt === bestGain) scoringMoves.push({ idx, letter });
        }
      }
      if (scoringMoves.length) return pickRand(scoringMoves, rng);

      // Avoid setting up immediate SOS for opponent
      const safeMoves = [];
      const fallbackMoves = [];
      for (const idx of empties) {
        for (const letter of ["S", "O"]) {
          const mv = { idx, letter };
          fallbackMoves.push(mv);
          const nextSt = sosEngine.applyMove(state, mv).state;
          let givesAway = false;
          for (const e2 of empties) {
            if (e2 === idx) continue;
            const bS = [...nextSt.board]; bS[e2] = "S";
            const bO = [...nextSt.board]; bO[e2] = "O";
            if (sosFindNewLines(bS, state.size, e2, "S").length > 0 ||
                sosFindNewLines(bO, state.size, e2, "O").length > 0) {
              givesAway = true;
              break;
            }
          }
          if (!givesAway) safeMoves.push(mv);
        }
      }
      return pickRand(safeMoves.length ? safeMoves : fallbackMoves, rng);
    },
  };

  /* =========================================================
     5. ZANJIR REAKSIYA (zanjir / Chain Reaction)
     ========================================================= */
  function chainNeighbors(size, idx) {
    const r = Math.floor(idx / size);
    const c = idx % size;
    const nbs = [];
    if (r > 0) nbs.push((r - 1) * size + c);
    if (r < size - 1) nbs.push((r + 1) * size + c);
    if (c > 0) nbs.push(r * size + (c - 1));
    if (c < size - 1) nbs.push(r * size + (c + 1));
    return nbs;
  }

  function chainCritical(size, idx) {
    const r = Math.floor(idx / size);
    const c = idx % size;
    let deg = 4;
    if (r === 0 || r === size - 1) deg--;
    if (c === 0 || c === size - 1) deg--;
    return deg;
  }

  function chainCountOrbs(owners, counts, playerCount) {
    const totals = Array(playerCount).fill(0);
    for (let i = 0; i < owners.length; i++) {
      if (owners[i] >= 0) totals[owners[i]] += counts[i];
    }
    return totals;
  }

  const zanjirEngine = {
    createState({ playerCount = 2, variant = "6x6", startTurn = 0 } = {}) {
      const p = clampPlayers(playerCount);
      const size = variant === "5x5" ? 5 : 6;
      const total = size * size;
      return {
        gameId: "zanjir",
        variant,
        playerCount: p,
        size,
        counts: Array(total).fill(0),
        owners: Array(total).fill(-1),
        hasPlayed: Array(p).fill(false),
        eliminated: Array(p).fill(false),
        moveCount: 0,
        startTurn: startTurn % p,
        turn: startTurn % p,
        status: "playing",
        winner: -1,
        lastMove: -1,
      };
    },
    applyMove(state, idxArg) {
      if (state.status !== "playing") return { ok: false, error: "Oʻyin tugagan" };
      const idx = Number(idxArg);
      if (!Number.isInteger(idx) || idx < 0 || idx >= state.counts.length) {
        return { ok: false, error: "Notoʻgʻri katak" };
      }
      const p = state.turn;
      if (state.owners[idx] !== -1 && state.owners[idx] !== p) {
        return { ok: false, error: "Bu katak raqibniki" };
      }

      const counts = [...state.counts];
      const owners = [...state.owners];
      const hasPlayed = [...state.hasPlayed];
      const eliminated = [...state.eliminated];
      const moveCount = state.moveCount + 1;

      counts[idx] += 1;
      owners[idx] = p;
      hasPlayed[p] = true;

      const waves = [{ counts: [...counts], owners: [...owners], exploded: [] }];
      let instantWinner = -1;

      for (let w = 0; w < 60; w++) {
        const overloaded = [];
        for (let i = 0; i < counts.length; i++) {
          if (counts[i] >= chainCritical(state.size, i)) overloaded.push(i);
        }
        if (!overloaded.length) break;

        for (const cell of overloaded) {
          const crit = chainCritical(state.size, cell);
          counts[cell] -= crit;
          if (counts[cell] <= 0) {
            counts[cell] = 0;
            owners[cell] = -1;
          }
          for (const nb of chainNeighbors(state.size, cell)) {
            counts[nb] += 1;
            owners[nb] = p;
          }
        }
        waves.push({ counts: [...counts], owners: [...owners], exploded: overloaded });

        if (moveCount >= state.playerCount) {
          const totals = chainCountOrbs(owners, counts, state.playerCount);
          const alive = totals.map((t, i) => (t > 0 ? i : -1)).filter((i) => i !== -1);
          if (alive.length === 1) {
            instantWinner = alive[0];
            for (let i = 0; i < state.playerCount; i++) eliminated[i] = i !== instantWinner;
            break;
          }
        }
      }

      if (instantWinner !== -1) {
        return {
          ok: true,
          waves,
          state: {
            ...state,
            counts,
            owners,
            hasPlayed,
            eliminated,
            moveCount,
            status: "win",
            winner: instantWinner,
            lastMove: idx,
          },
        };
      }

      if (moveCount >= state.playerCount) {
        const totals = chainCountOrbs(owners, counts, state.playerCount);
        for (let i = 0; i < state.playerCount; i++) {
          if (hasPlayed[i] && totals[i] === 0) eliminated[i] = true;
        }
        const remaining = [];
        for (let i = 0; i < state.playerCount; i++) if (!eliminated[i]) remaining.push(i);
        if (remaining.length === 1) {
          return {
            ok: true,
            waves,
            state: {
              ...state,
              counts,
              owners,
              hasPlayed,
              eliminated,
              moveCount,
              status: "win",
              winner: remaining[0],
              lastMove: idx,
            },
          };
        }
      }

      let next = nextSeat(p, state.playerCount);
      for (let k = 0; k < state.playerCount; k++) {
        if (!eliminated[next]) break;
        next = nextSeat(next, state.playerCount);
      }

      return {
        ok: true,
        waves,
        state: {
          ...state,
          counts,
          owners,
          hasPlayed,
          eliminated,
          moveCount,
          turn: next,
          lastMove: idx,
        },
      };
    },
    aiMove(state, rng) {
      if (state.status !== "playing") return null;
      const p = state.turn;
      const legal = [];
      for (let i = 0; i < state.counts.length; i++) {
        if (state.owners[i] === -1 || state.owners[i] === p) legal.push(i);
      }
      if (!legal.length) return null;

      let bestScore = -9999;
      let bestMoves = [];
      for (const idx of legal) {
        const res = zanjirEngine.applyMove(state, idx);
        if (!res.ok) continue;
        if (res.state.status === "win" && res.state.winner === p) return idx;
        const totals = chainCountOrbs(res.state.owners, res.state.counts, state.playerCount);
        const ownOrbs = totals[p];
        const oppOrbs = totals.reduce((acc, v, i) => (i === p ? acc : acc + v), 0);
        const crit = chainCritical(state.size, idx);
        let sc = (ownOrbs - oppOrbs) * 3 + (4 - crit) * 2;
        if (state.counts[idx] === crit - 1) sc += 5;
        // Caution if adjacent neighbor is opponent's critical-1
        for (const nb of chainNeighbors(state.size, idx)) {
          if (state.owners[nb] !== -1 && state.owners[nb] !== p && state.counts[nb] === chainCritical(state.size, nb) - 1) {
            sc -= 8;
          }
        }
        if (sc > bestScore) { bestScore = sc; bestMoves = [idx]; }
        else if (sc === bestScore) bestMoves.push(idx);
      }
      return pickRand(bestMoves, rng);
    },
  };

  /* =========================================================
     6. XOTIRA JANGI (xotira / Memory Match)
     ========================================================= */
  function xotiraConfig(variant) {
    return variant === "5x4" ? { cols: 5, rows: 4, pairs: 10 } : { cols: 4, rows: 4, pairs: 8 };
  }

  const xotiraEngine = {
    createState({ playerCount = 2, variant = "4x4", startTurn = 0, rng } = {}) {
      const p = clampPlayers(playerCount);
      const cfg = xotiraConfig(variant);
      const raw = [];
      for (let i = 0; i < cfg.pairs; i++) raw.push(i, i);
      const deck = shuffleWith(raw, rng);
      return {
        gameId: "xotira",
        variant,
        playerCount: p,
        cols: cfg.cols,
        rows: cfg.rows,
        pairs: cfg.pairs,
        deck,
        matched: Array(deck.length).fill(-1),
        open: [],
        resolving: false,
        seen: {},
        points: Array(p).fill(0),
        startTurn: startTurn % p,
        turn: startTurn % p,
        status: "playing",
        winner: -1,
        winners: [],
        extraTurn: false,
      };
    },
    applyMove(state, idxArg) {
      if (state.status !== "playing") return { ok: false, error: "Oʻyin tugagan" };
      if (state.resolving) return { ok: false, error: "Kartalar yopilishini kuting" };
      const idx = Number(idxArg);
      if (!Number.isInteger(idx) || idx < 0 || idx >= state.deck.length) {
        return { ok: false, error: "Notoʻgʻri karta" };
      }
      if (state.matched[idx] !== -1 || state.open.includes(idx)) {
        return { ok: false, error: "Bu karta allaqachon ochilgan" };
      }

      const open = [...state.open, idx];
      const seen = { ...state.seen, [idx]: state.deck[idx] };
      if (open.length === 1) {
        return { ok: true, state: { ...state, open, seen, extraTurn: false } };
      }

      const [a, b] = open;
      if (state.deck[a] === state.deck[b]) {
        const matched = [...state.matched];
        const points = [...state.points];
        const p = state.turn;
        matched[a] = p;
        matched[b] = p;
        points[p] += 1;

        const done = matched.every((m) => m !== -1);
        if (done) {
          const outcome = computePointOutcome(points);
          return {
            ok: true,
            matchedPair: true,
            state: {
              ...state,
              matched,
              points,
              open: [],
              seen,
              status: outcome.status,
              winner: outcome.winner,
              winners: outcome.winners,
              extraTurn: false,
            },
          };
        }
        return {
          ok: true,
          matchedPair: true,
          state: {
            ...state,
            matched,
            points,
            open: [],
            seen,
            extraTurn: true,
          },
        };
      }

      return {
        ok: true,
        mismatch: true,
        state: {
          ...state,
          open,
          seen,
          resolving: true,
          extraTurn: false,
        },
      };
    },
    resolveMismatch(state) {
      if (!state.resolving) return state;
      return {
        ...state,
        open: [],
        resolving: false,
        turn: nextSeat(state.turn, state.playerCount),
      };
    },
    aiMove(state, rng) {
      if (state.status !== "playing" || state.resolving) return null;
      const r = rng || Math.random;
      const available = [];
      for (let i = 0; i < state.deck.length; i++) {
        if (state.matched[i] === -1 && !state.open.includes(i)) available.push(i);
      }
      if (!available.length) return null;

      if (state.open.length === 1) {
        const first = state.open[0];
        const targetIcon = state.deck[first];
        const knownMatch = available.find((i) => state.seen[i] === targetIcon);
        if (knownMatch !== undefined && r() < 0.85) return knownMatch;
        const unseen = available.filter((i) => state.seen[i] === undefined);
        return pickRand(unseen.length ? unseen : available, r);
      }

      // 0 open: look for a known pair in seen
      const byIcon = new Map();
      for (const idx of available) {
        const icon = state.seen[idx];
        if (icon !== undefined) {
          if (byIcon.has(icon) && r() < 0.8) return byIcon.get(icon);
          byIcon.set(icon, idx);
        }
      }
      const unseen = available.filter((i) => state.seen[i] === undefined);
      return pickRand(unseen.length ? unseen : available, r);
    },
  };

  const STOL_ENGINES = {
    xo: xoEngine,
    tortqator: c4Engine,
    kataklar: kataklarEngine,
    sos: sosEngine,
    zanjir: zanjirEngine,
    xotira: xotiraEngine,
  };

  const exported = {
    STOL_SEATS,
    STOL_GAMES,
    STOL_ENGINES,
    xoExpiringCell,
    chainCritical,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  } else {
    globalScope.STOL_SEATS = STOL_SEATS;
    globalScope.STOL_GAMES = STOL_GAMES;
    globalScope.STOL_ENGINES = STOL_ENGINES;
    globalScope.xoExpiringCell = xoExpiringCell;
    globalScope.chainCritical = chainCritical;
  }
})(typeof window !== "undefined" ? window : globalThis);
