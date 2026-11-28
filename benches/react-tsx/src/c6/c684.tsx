import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2053 } from '../c20/c2053';
import { Component2054 } from '../c20/c2054';
import { Component2055 } from '../c20/c2055';

interface Item684<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode684 { Compact, Expanded, Hidden }

export interface Component684Props extends BaseProps {
  label?: string;
  initialMode?: Mode684;
  children?: ReactNode;
}

function computeItems684(seed: number, size: number): Item684[] {
  const items: Item684[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 62) % 997 });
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

export function Component684({ id, depth, className, onSelect, label = 'Component 684', initialMode = Mode684.Compact }: Component684Props) {
  const [mode, setMode] = useState<Mode684>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems684(62, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode684.Compact ? Mode684.Expanded : Mode684.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode684.Hidden) return null;

  return (
    <section className={classNames('component-684', className, mode === Mode684.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode684.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2053 id={id + '-2053'} depth={depth + 1} onSelect={onSelect} />
        <Component2054 id={id + '-2054'} depth={depth + 1} onSelect={onSelect} />
        <Component2055 id={id + '-2055'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
