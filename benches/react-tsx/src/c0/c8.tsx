import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component25 } from './c25';
import { Component26 } from './c26';
import { Component27 } from './c27';

interface Item8<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode8 { Compact, Expanded, Hidden }

export interface Component8Props extends BaseProps {
  label?: string;
  initialMode?: Mode8;
  children?: ReactNode;
}

function computeItems8(seed: number, size: number): Item8[] {
  const items: Item8[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 425) % 997 });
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

export function Component8({ id, depth, className, onSelect, label = 'Component 8', initialMode = Mode8.Compact }: Component8Props) {
  const [mode, setMode] = useState<Mode8>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems8(425, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode8.Compact ? Mode8.Expanded : Mode8.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode8.Hidden) return null;

  return (
    <section className={classNames('component-8', className, mode === Mode8.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode8.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component25 id={id + '-25'} depth={depth + 1} onSelect={onSelect} />
        <Component26 id={id + '-26'} depth={depth + 1} onSelect={onSelect} />
        <Component27 id={id + '-27'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
