import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1543 } from '../c15/c1543';
import { Component1544 } from '../c15/c1544';
import { Component1545 } from '../c15/c1545';

interface Item514<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode514 { Compact, Expanded, Hidden }

export interface Component514Props extends BaseProps {
  label?: string;
  initialMode?: Mode514;
  children?: ReactNode;
}

function computeItems514(seed: number, size: number): Item514[] {
  const items: Item514[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 767) % 997 });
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

export function Component514({ id, depth, className, onSelect, label = 'Component 514', initialMode = Mode514.Compact }: Component514Props) {
  const [mode, setMode] = useState<Mode514>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems514(767, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode514.Compact ? Mode514.Expanded : Mode514.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode514.Hidden) return null;

  return (
    <section className={classNames('component-514', className, mode === Mode514.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode514.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1543 id={id + '-1543'} depth={depth + 1} onSelect={onSelect} />
        <Component1544 id={id + '-1544'} depth={depth + 1} onSelect={onSelect} />
        <Component1545 id={id + '-1545'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
