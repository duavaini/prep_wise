// Company topic weightage — what each company focuses on in interviews
const COMPANY_FOCUS = {
  Google: ['Arrays', 'Dynamic Programming', 'Graphs', 'Trees', 'Strings'],
  Microsoft: ['Trees', 'Graphs', 'Arrays', 'Linked Lists', 'Dynamic Programming'],
  Adobe: ['Arrays', 'Strings', 'Dynamic Programming', 'Trees', 'Sliding Window'],
  Visa: ['Arrays', 'Strings', 'Hashing', 'Sorting', 'Binary Search'],
  Razorpay: ['Arrays', 'Strings', 'Hashing', 'Trees', 'Dynamic Programming'],
  Sprinklr: ['Graphs', 'Trees', 'Arrays', 'Dynamic Programming', 'Strings'],
  'Texas Instruments': ['Arrays', 'Bit Manipulation', 'Binary Search', 'Strings', 'Math'],
  Amazon: ['Trees', 'Graphs', 'Arrays', 'Dynamic Programming', 'Sliding Window'],
};

// Real Leetcode problems per topic
const PROBLEMS_BY_TOPIC = {
  Arrays: [
    { title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
    { title: 'Maximum Subarray', difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-subarray/' },
    { title: 'Product of Array Except Self', difficulty: 'Medium', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
    { title: 'Container With Most Water', difficulty: 'Medium', url: 'https://leetcode.com/problems/container-with-most-water/' },
  ],
  'Dynamic Programming': [
    { title: 'Climbing Stairs', difficulty: 'Easy', url: 'https://leetcode.com/problems/climbing-stairs/' },
    { title: 'Coin Change', difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/' },
    { title: 'Longest Increasing Subsequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
    { title: 'Partition Equal Subset Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/partition-equal-subset-sum/' },
  ],
  Graphs: [
    { title: 'Number of Islands', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/' },
    { title: 'Course Schedule', difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule/' },
    { title: 'Clone Graph', difficulty: 'Medium', url: 'https://leetcode.com/problems/clone-graph/' },
    { title: 'Pacific Atlantic Water Flow', difficulty: 'Medium', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' },
  ],
  Trees: [
    { title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
    { title: 'Validate Binary Search Tree', difficulty: 'Medium', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
    { title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
    { title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' },
  ],
  Strings: [
    { title: 'Valid Anagram', difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-anagram/' },
    { title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
    { title: 'Group Anagrams', difficulty: 'Medium', url: 'https://leetcode.com/problems/group-anagrams/' },
    { title: 'Minimum Window Substring', difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-window-substring/' },
  ],
  'Binary Search': [
    { title: 'Binary Search', difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-search/' },
    { title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
    { title: 'Search in Rotated Sorted Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
    { title: 'Median of Two Sorted Arrays', difficulty: 'Hard', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
  ],
  'Sliding Window': [
    { title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
    { title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
    { title: 'Minimum Size Subarray Sum', difficulty: 'Medium', url: 'https://leetcode.com/problems/minimum-size-subarray-sum/' },
    { title: 'Sliding Window Maximum', difficulty: 'Hard', url: 'https://leetcode.com/problems/sliding-window-maximum/' },
  ],
  'Linked Lists': [
    { title: 'Reverse Linked List', difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-linked-list/' },
    { title: 'Merge Two Sorted Lists', difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
    { title: 'Linked List Cycle', difficulty: 'Easy', url: 'https://leetcode.com/problems/linked-list-cycle/' },
    { title: 'Reorder List', difficulty: 'Medium', url: 'https://leetcode.com/problems/reorder-list/' },
  ],
  Hashing: [
    { title: 'Two Sum', difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/' },
    { title: 'Group Anagrams', difficulty: 'Medium', url: 'https://leetcode.com/problems/group-anagrams/' },
    { title: 'Top K Frequent Elements', difficulty: 'Medium', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
    { title: 'Longest Consecutive Sequence', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' },
  ],
  Sorting: [
    { title: 'Sort Colors', difficulty: 'Medium', url: 'https://leetcode.com/problems/sort-colors/' },
    { title: 'Merge Intervals', difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-intervals/' },
    { title: 'Kth Largest Element in an Array', difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
  ],
  'Bit Manipulation': [
    { title: 'Single Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/single-number/' },
    { title: 'Number of 1 Bits', difficulty: 'Easy', url: 'https://leetcode.com/problems/number-of-1-bits/' },
    { title: 'Reverse Bits', difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-bits/' },
    { title: 'Sum of Two Integers', difficulty: 'Medium', url: 'https://leetcode.com/problems/sum-of-two-integers/' },
  ],
  Math: [
    { title: 'Palindrome Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/palindrome-number/' },
    { title: 'Pow(x, n)', difficulty: 'Medium', url: 'https://leetcode.com/problems/powx-n/' },
    { title: 'Happy Number', difficulty: 'Easy', url: 'https://leetcode.com/problems/happy-number/' },
  ],
};

// Simulate topic scores based on handles provided
// In a real version this would call Leetcode/CF APIs
function generateTopicScores(lcHandle, cfHandle, company) {
  const topics = COMPANY_FOCUS[company] || COMPANY_FOCUS['Google'];
  const allTopics = [...new Set([...topics, 'Hashing', 'Sorting', 'Linked Lists'])];

  // Seed random scores based on handle string so same handle = same result
  const seed = (lcHandle + cfHandle).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const rand = (i) => ((seed * (i + 7) * 31) % 70) + 20; // score between 20-90

  return allTopics.map((topic, i) => {
    const score = rand(i);
    return {
      name: topic,
      score,
      status: score >= 60 ? 'strong' : 'weak',
      isCompanyFocus: topics.includes(topic),
    };
  });
}

// Pick problems for weak topics that the company focuses on
function generateProblems(topicScores, company) {
  const weakCompanyTopics = topicScores
    .filter(t => t.status === 'weak' && t.isCompanyFocus)
    .map(t => t.name);

  const problems = [];
  for (const topic of weakCompanyTopics) {
    const pool = PROBLEMS_BY_TOPIC[topic] || [];
    for (const p of pool) {
      if (problems.length < 8) {
        problems.push({ ...p, topic });
      }
    }
  }

  // If not enough weak topics, fill from strong company topics
  if (problems.length < 4) {
    const strongTopics = topicScores.filter(t => t.isCompanyFocus).map(t => t.name);
    for (const topic of strongTopics) {
      const pool = PROBLEMS_BY_TOPIC[topic] || [];
      for (const p of pool.slice(2)) {
        if (problems.length < 8) problems.push({ ...p, topic });
      }
    }
  }

  return problems.slice(0, 8);
}

export function analyzeProfile(lcHandle, cfHandle, company) {
  const topicScores = generateTopicScores(lcHandle, cfHandle, company);
  const problems = generateProblems(topicScores, company);

  const weakCount = topicScores.filter(t => t.status === 'weak' && t.isCompanyFocus).length;
  const strongCount = topicScores.filter(t => t.status === 'strong').length;

  // Simulate LC solved count from handle length (placeholder)
  const lcSolved = lcHandle ? 150 + (lcHandle.length * 17) % 200 : null;
  const cfRating = cfHandle ? 1000 + (cfHandle.length * 43) % 600 : null;

  return {
    stats: { lcSolved, cfRating, weakCount, strongCount },
    topics: topicScores.sort((a, b) => a.score - b.score), // weakest first
    problems,
  };
}
