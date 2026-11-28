import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component310 } from '../c3/c310';
import { Component311 } from '../c3/c311';
import { Component312 } from '../c3/c312';

interface Item103<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode103 { Compact, Expanded, Hidden }

export interface Component103Props extends BaseProps {
  label?: string;
  initialMode?: Mode103;
  children?: ReactNode;
}

function computeItems103(seed: number, size: number): Item103[] {
  const items: Item103[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 523) % 997 });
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

export function Component103({ id, depth, className, onSelect, label = 'Component 103', initialMode = Mode103.Compact }: Component103Props) {
  const [mode, setMode] = useState<Mode103>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems103(523, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode103.Compact ? Mode103.Expanded : Mode103.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode103.Hidden) return null;

  return (
    <section className={classNames('component-103', className, mode === Mode103.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode103.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component310 id={id + '-310'} depth={depth + 1} onSelect={onSelect} />
        <Component311 id={id + '-311'} depth={depth + 1} onSelect={onSelect} />
        <Component312 id={id + '-312'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
