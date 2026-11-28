import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2227 } from '../c22/c2227';
import { Component2228 } from '../c22/c2228';
import { Component2229 } from '../c22/c2229';

interface Item742<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode742 { Compact, Expanded, Hidden }

export interface Component742Props extends BaseProps {
  label?: string;
  initialMode?: Mode742;
  children?: ReactNode;
}

function computeItems742(seed: number, size: number): Item742[] {
  const items: Item742[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 473) % 997 });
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

export function Component742({ id, depth, className, onSelect, label = 'Component 742', initialMode = Mode742.Compact }: Component742Props) {
  const [mode, setMode] = useState<Mode742>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems742(473, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode742.Compact ? Mode742.Expanded : Mode742.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode742.Hidden) return null;

  return (
    <section className={classNames('component-742', className, mode === Mode742.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode742.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2227 id={id + '-2227'} depth={depth + 1} onSelect={onSelect} />
        <Component2228 id={id + '-2228'} depth={depth + 1} onSelect={onSelect} />
        <Component2229 id={id + '-2229'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
