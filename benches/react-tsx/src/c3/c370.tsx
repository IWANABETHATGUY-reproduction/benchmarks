import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1111 } from '../c11/c1111';
import { Component1112 } from '../c11/c1112';
import { Component1113 } from '../c11/c1113';

interface Item370<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode370 { Compact, Expanded, Hidden }

export interface Component370Props extends BaseProps {
  label?: string;
  initialMode?: Mode370;
  children?: ReactNode;
}

function computeItems370(seed: number, size: number): Item370[] {
  const items: Item370[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 550) % 997 });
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

export function Component370({ id, depth, className, onSelect, label = 'Component 370', initialMode = Mode370.Compact }: Component370Props) {
  const [mode, setMode] = useState<Mode370>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems370(550, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode370.Compact ? Mode370.Expanded : Mode370.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode370.Hidden) return null;

  return (
    <section className={classNames('component-370', className, mode === Mode370.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode370.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1111 id={id + '-1111'} depth={depth + 1} onSelect={onSelect} />
        <Component1112 id={id + '-1112'} depth={depth + 1} onSelect={onSelect} />
        <Component1113 id={id + '-1113'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
