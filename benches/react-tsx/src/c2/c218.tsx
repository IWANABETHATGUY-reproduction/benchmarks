import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component655 } from '../c6/c655';
import { Component656 } from '../c6/c656';
import { Component657 } from '../c6/c657';

interface Item218<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode218 { Compact, Expanded, Hidden }

export interface Component218Props extends BaseProps {
  label?: string;
  initialMode?: Mode218;
  children?: ReactNode;
}

function computeItems218(seed: number, size: number): Item218[] {
  const items: Item218[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 611) % 997 });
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

export function Component218({ id, depth, className, onSelect, label = 'Component 218', initialMode = Mode218.Compact }: Component218Props) {
  const [mode, setMode] = useState<Mode218>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems218(611, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode218.Compact ? Mode218.Expanded : Mode218.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode218.Hidden) return null;

  return (
    <section className={classNames('component-218', className, mode === Mode218.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode218.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component655 id={id + '-655'} depth={depth + 1} onSelect={onSelect} />
        <Component656 id={id + '-656'} depth={depth + 1} onSelect={onSelect} />
        <Component657 id={id + '-657'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
