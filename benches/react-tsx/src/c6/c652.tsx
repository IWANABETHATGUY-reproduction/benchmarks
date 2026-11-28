import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1957 } from '../c19/c1957';
import { Component1958 } from '../c19/c1958';
import { Component1959 } from '../c19/c1959';

interface Item652<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode652 { Compact, Expanded, Hidden }

export interface Component652Props extends BaseProps {
  label?: string;
  initialMode?: Mode652;
  children?: ReactNode;
}

function computeItems652(seed: number, size: number): Item652[] {
  const items: Item652[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 455) % 997 });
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

export function Component652({ id, depth, className, onSelect, label = 'Component 652', initialMode = Mode652.Compact }: Component652Props) {
  const [mode, setMode] = useState<Mode652>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems652(455, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode652.Compact ? Mode652.Expanded : Mode652.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode652.Hidden) return null;

  return (
    <section className={classNames('component-652', className, mode === Mode652.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode652.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1957 id={id + '-1957'} depth={depth + 1} onSelect={onSelect} />
        <Component1958 id={id + '-1958'} depth={depth + 1} onSelect={onSelect} />
        <Component1959 id={id + '-1959'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
