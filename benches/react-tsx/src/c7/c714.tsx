import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2143 } from '../c21/c2143';
import { Component2144 } from '../c21/c2144';
import { Component2145 } from '../c21/c2145';

interface Item714<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode714 { Compact, Expanded, Hidden }

export interface Component714Props extends BaseProps {
  label?: string;
  initialMode?: Mode714;
  children?: ReactNode;
}

function computeItems714(seed: number, size: number): Item714[] {
  const items: Item714[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 135) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component714({ id, depth, className, onSelect, label = 'Component 714', initialMode = Mode714.Compact }: Component714Props) {
  const [mode, setMode] = useState<Mode714>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems714(135, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode714.Compact ? Mode714.Expanded : Mode714.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode714.Hidden) return null;

  return (
    <section className={classNames('component-714', className, mode === Mode714.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode714.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2143 id={id + '-2143'} depth={depth + 1} onSelect={onSelect} />
        <Component2144 id={id + '-2144'} depth={depth + 1} onSelect={onSelect} />
        <Component2145 id={id + '-2145'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
