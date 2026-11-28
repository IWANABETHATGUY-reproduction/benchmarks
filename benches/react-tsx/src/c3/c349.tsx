import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1048 } from '../c10/c1048';
import { Component1049 } from '../c10/c1049';
import { Component1050 } from '../c10/c1050';

interface Item349<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode349 { Compact, Expanded, Hidden }

export interface Component349Props extends BaseProps {
  label?: string;
  initialMode?: Mode349;
  children?: ReactNode;
}

function computeItems349(seed: number, size: number): Item349[] {
  const items: Item349[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 449) % 997 });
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

export function Component349({ id, depth, className, onSelect, label = 'Component 349', initialMode = Mode349.Compact }: Component349Props) {
  const [mode, setMode] = useState<Mode349>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems349(449, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode349.Compact ? Mode349.Expanded : Mode349.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode349.Hidden) return null;

  return (
    <section className={classNames('component-349', className, mode === Mode349.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode349.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1048 id={id + '-1048'} depth={depth + 1} onSelect={onSelect} />
        <Component1049 id={id + '-1049'} depth={depth + 1} onSelect={onSelect} />
        <Component1050 id={id + '-1050'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
