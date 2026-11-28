import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component202 } from '../c2/c202';
import { Component203 } from '../c2/c203';
import { Component204 } from '../c2/c204';

interface Item67<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode67 { Compact, Expanded, Hidden }

export interface Component67Props extends BaseProps {
  label?: string;
  initialMode?: Mode67;
  children?: ReactNode;
}

function computeItems67(seed: number, size: number): Item67[] {
  const items: Item67[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 510) % 997 });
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

export function Component67({ id, depth, className, onSelect, label = 'Component 67', initialMode = Mode67.Compact }: Component67Props) {
  const [mode, setMode] = useState<Mode67>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems67(510, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode67.Compact ? Mode67.Expanded : Mode67.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode67.Hidden) return null;

  return (
    <section className={classNames('component-67', className, mode === Mode67.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode67.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component202 id={id + '-202'} depth={depth + 1} onSelect={onSelect} />
        <Component203 id={id + '-203'} depth={depth + 1} onSelect={onSelect} />
        <Component204 id={id + '-204'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
