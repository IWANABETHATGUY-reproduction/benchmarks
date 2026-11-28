import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4519 } from '../c45/c4519';
import { Component4520 } from '../c45/c4520';
import { Component4521 } from '../c45/c4521';

interface Item1506<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1506 { Compact, Expanded, Hidden }

export interface Component1506Props extends BaseProps {
  label?: string;
  initialMode?: Mode1506;
  children?: ReactNode;
}

function computeItems1506(seed: number, size: number): Item1506[] {
  const items: Item1506[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 512) % 997 });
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

export function Component1506({ id, depth, className, onSelect, label = 'Component 1506', initialMode = Mode1506.Compact }: Component1506Props) {
  const [mode, setMode] = useState<Mode1506>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1506(512, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1506.Compact ? Mode1506.Expanded : Mode1506.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1506.Hidden) return null;

  return (
    <section className={classNames('component-1506', className, mode === Mode1506.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1506.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4519 id={id + '-4519'} depth={depth + 1} onSelect={onSelect} />
        <Component4520 id={id + '-4520'} depth={depth + 1} onSelect={onSelect} />
        <Component4521 id={id + '-4521'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
