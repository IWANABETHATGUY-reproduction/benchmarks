import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4147 } from '../c41/c4147';
import { Component4148 } from '../c41/c4148';
import { Component4149 } from '../c41/c4149';

interface Item1382<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1382 { Compact, Expanded, Hidden }

export interface Component1382Props extends BaseProps {
  label?: string;
  initialMode?: Mode1382;
  children?: ReactNode;
}

function computeItems1382(seed: number, size: number): Item1382[] {
  const items: Item1382[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 604) % 997 });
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

export function Component1382({ id, depth, className, onSelect, label = 'Component 1382', initialMode = Mode1382.Compact }: Component1382Props) {
  const [mode, setMode] = useState<Mode1382>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1382(604, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1382.Compact ? Mode1382.Expanded : Mode1382.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1382.Hidden) return null;

  return (
    <section className={classNames('component-1382', className, mode === Mode1382.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1382.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4147 id={id + '-4147'} depth={depth + 1} onSelect={onSelect} />
        <Component4148 id={id + '-4148'} depth={depth + 1} onSelect={onSelect} />
        <Component4149 id={id + '-4149'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
